import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { portfolioData as defaultPortfolioData } from '@/utils/portfolio-data'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

const LOCAL_STORAGE_KEY = 'portfolio_cms_content_v1'
const THEME_STORAGE_KEY = 'portfolio_theme'
const MAX_FAILED_ATTEMPTS = 5
const LOCKOUT_MS = 30_000

const DEFAULT_CORE_SKILLS = [
  'Vue.js',
  'Laravel',
  'Tailwind CSS',
  'PostgreSQL',
  'Supabase',
  'Python',
  'MikroTik',
  'Cisco IOS',
  'Wireshark',
  'Burp Suite',
  'Kali Linux',
  'OSPF / BGP',
]

const localPassHash = import.meta.env.VITE_LOCAL_ADMIN_PASS_HASH?.trim().toLowerCase() || ''

const sha256Hex = async (text) => {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const cloneDefaultData = () =>
  JSON.parse(
    JSON.stringify({
      ...defaultPortfolioData,
      coreSkills: defaultPortfolioData.coreSkills || DEFAULT_CORE_SKILLS,
    }),
  )

const defaultProjectsById = new Map(defaultPortfolioData.projects.map((p) => [p.id, p.image]))

// Remap stale dev/hashed Vite paths saved in Supabase to the current build's bundled asset URL.
const resolveProjectImage = (image, id) => {
  if (!image || typeof image !== 'string') return defaultProjectsById.get(id) || ''
  if (/^(https?:\/\/|data:image\/)/i.test(image)) return image
  if (image.includes('/src/assets/') || image.includes('/assets/')) {
    return defaultProjectsById.get(id) || image
  }
  return image
}

const mergeWithDefaults = (incoming) => {
  const base = cloneDefaultData()
  if (!incoming || typeof incoming !== 'object') return base

  const mergedProjects = Array.isArray(incoming.projects)
    ? incoming.projects.map((p) => ({
        ...p,
        image: resolveProjectImage(p.image, p.id),
      }))
    : base.projects

  return {
    ...base,
    ...incoming,
    personal: { ...base.personal, ...incoming.personal },
    social: { ...base.social, ...incoming.social },
    about: { ...base.about, ...incoming.about },
    coreSkills: Array.isArray(incoming.coreSkills) ? incoming.coreSkills : base.coreSkills,
    certifications: Array.isArray(incoming.certifications)
      ? incoming.certifications
      : base.certifications,
    experience: Array.isArray(incoming.experience) ? incoming.experience : base.experience,
    projects: mergedProjects,
  }
}

export const usePortfolioStore = defineStore('portfolio', () => {
  const data = ref(cloneDefaultData())
  const theme = ref('light')
  const adminOpen = ref(false)
  const user = ref(null)
  const localUnlocked = ref(false)
  const isLoading = ref(false)
  const isSaving = ref(false)
  const lastError = ref('')
  const failedAttempts = ref(0)
  const lockedUntil = ref(0)

  const hasLocalPassHash = Boolean(localPassHash)
  const isAuthenticated = computed(() =>
    isSupabaseConfigured ? Boolean(user.value) : localUnlocked.value,
  )

  const applyTheme = (nextTheme) => {
    const resolved = nextTheme === 'dark' ? 'dark' : 'light'
    theme.value = resolved
    document.documentElement.dataset.theme = resolved
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', resolved === 'dark' ? '#0A0A0A' : '#FFFFFF')
    }
  }

  const initTheme = () => {
    const attrTheme = document.documentElement.dataset.theme
    if (attrTheme === 'dark' || attrTheme === 'light') {
      applyTheme(attrTheme)
      return
    }
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved)
      return
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }

  const toggleTheme = () => {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    localStorage.setItem(THEME_STORAGE_KEY, next)
  }

  const openAdmin = () => {
    lastError.value = ''
    adminOpen.value = true
  }

  const closeAdmin = () => {
    adminOpen.value = false
    if (window.location.hash === '#manage') {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  const checkLockout = () => {
    const remaining = lockedUntil.value - Date.now()
    if (remaining > 0) {
      const secs = Math.ceil(remaining / 1000)
      lastError.value = `Too many failed attempts. Wait ${secs}s before trying again.`
      return true
    }
    return false
  }

  const recordFailedAttempt = () => {
    failedAttempts.value += 1
    if (failedAttempts.value >= MAX_FAILED_ATTEMPTS) {
      lockedUntil.value = Date.now() + LOCKOUT_MS
      failedAttempts.value = 0
    }
  }

  const checkSession = async () => {
    if (!isSupabaseConfigured || !supabase) return
    const { data: sessionData } = await supabase.auth.getSession()
    user.value = sessionData?.session?.user ?? null
  }

  const signIn = async (email, password) => {
    lastError.value = ''
    if (checkLockout()) return false

    if (isSupabaseConfigured && supabase) {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        recordFailedAttempt()
        lastError.value = error.message
        return false
      }
      failedAttempts.value = 0
      lockedUntil.value = 0
      user.value = authData.user
      return true
    }

    if (!hasLocalPassHash) {
      lastError.value =
        'Manager is locked. Configure Supabase Auth (or VITE_LOCAL_ADMIN_PASS_HASH for localhost) in .env.'
      return false
    }

    const inputHash = await sha256Hex(password)
    if (inputHash !== localPassHash) {
      recordFailedAttempt()
      lastError.value = 'Invalid passphrase.'
      return false
    }

    failedAttempts.value = 0
    lockedUntil.value = 0
    localUnlocked.value = true
    return true
  }

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    user.value = null
    localUnlocked.value = false
  }

  const loadContent = async () => {
    isLoading.value = true
    lastError.value = ''

    try {
      if (isSupabaseConfigured && supabase) {
        const { data: row, error } = await supabase
          .from('portfolio_content')
          .select('data')
          .eq('id', 'main')
          .maybeSingle()

        if (!error && row?.data) {
          data.value = mergeWithDefaults(row.data)
          return
        }
      }

      const cached = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (cached) {
        data.value = mergeWithDefaults(JSON.parse(cached))
      }
    } catch (err) {
      lastError.value = err?.message || 'Failed to load content.'
    } finally {
      isLoading.value = false
    }
  }

  const saveContent = async (updatedData) => {
    if (!isAuthenticated.value) {
      lastError.value = 'Authentication required before saving changes.'
      return false
    }

    isSaving.value = true
    lastError.value = ''
    const merged = mergeWithDefaults(updatedData)

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('portfolio_content').upsert(
          {
            id: 'main',
            data: merged,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'id' },
        )

        if (error) {
          lastError.value = error.message
          return false
        }
      }

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged))
      data.value = merged
      return true
    } catch (err) {
      lastError.value = err?.message || 'Failed to save changes.'
      return false
    } finally {
      isSaving.value = false
    }
  }

  const uploadImage = async (file) => {
    if (!file || !isAuthenticated.value) return null

    if (isSupabaseConfigured && supabase && user.value) {
      const ext = file.name.split('.').pop() || 'png'
      const fileName = `project-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
      const { error } = await supabase.storage
        .from('portfolio-assets')
        .upload(fileName, file, { upsert: true })

      if (!error) {
        const { data: publicUrlData } = supabase.storage
          .from('portfolio-assets')
          .getPublicUrl(fileName)
        return publicUrlData?.publicUrl || null
      }
    }

    // Fall back to Data URL when Supabase Storage is unavailable.
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const resetToDefault = async () => {
    if (!isAuthenticated.value) return
    const fresh = cloneDefaultData()
    localStorage.removeItem(LOCAL_STORAGE_KEY)
    if (isSupabaseConfigured && supabase && user.value) {
      await saveContent(fresh)
    } else {
      data.value = fresh
    }
  }

  return {
    data,
    theme,
    adminOpen,
    user,
    isAuthenticated,
    hasLocalPassHash,
    isLoading,
    isSaving,
    lastError,
    isSupabaseConfigured,
    initTheme,
    toggleTheme,
    openAdmin,
    closeAdmin,
    checkSession,
    signIn,
    signOut,
    loadContent,
    saveContent,
    uploadImage,
    resetToDefault,
  }
})
