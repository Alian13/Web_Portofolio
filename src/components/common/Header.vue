<template>
  <header class="sticky top-0 z-50 bg-raw-bg border-b-3 border-raw-ink">
    <nav class="max-w-[1180px] mx-auto px-4 sm:px-6" aria-label="Primary">
      <div class="flex items-center justify-between h-16 md:h-[72px] gap-4">
        <a
          href="#hero"
          class="font-display text-lg sm:text-xl uppercase tracking-tight text-raw-ink py-2 hover:bg-raw-ink hover:text-raw-bg px-1 transition-colors duration-100"
        >
          {{ store.data.personal.name }}
        </a>

        <div class="hidden lg:flex items-center gap-3">
          <ul class="flex items-center gap-1 mr-2">
            <li v-for="item in navItems" :key="item.id">
              <a
                :href="`#${item.id}`"
                :aria-current="activeSection === item.id ? 'true' : undefined"
                :class="[
                  'inline-flex items-center min-h-[44px] px-3 font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-100',
                  activeSection === item.id
                    ? 'bg-raw-ink text-raw-bg'
                    : 'text-raw-ink hover:bg-raw-ink hover:text-raw-bg',
                ]"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>

          <button
            type="button"
            :aria-pressed="store.theme === 'dark'"
            :aria-label="store.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            class="inline-flex items-center justify-center min-h-[44px] px-3.5 border-3 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-[0.1em] hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
            @click="store.toggleTheme()"
          >
            {{ store.theme === 'dark' ? 'Light' : 'Dark' }}
          </button>

          <a
            v-if="store.data.personal.cvUrl"
            :href="store.data.personal.cvUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center min-h-[44px] px-4 border-3 border-raw-ink bg-raw-ink text-raw-bg font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-raw-bg hover:text-raw-ink transition-colors duration-100"
          >
            Resume PDF
          </a>
        </div>

        <div class="lg:hidden flex items-center gap-2">
          <button
            type="button"
            :aria-pressed="store.theme === 'dark'"
            :aria-label="store.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            class="inline-flex items-center justify-center min-h-[44px] px-3 border-3 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-[0.1em] hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
            @click="store.toggleTheme()"
          >
            {{ store.theme === 'dark' ? 'Light' : 'Dark' }}
          </button>

          <button
            type="button"
            class="inline-flex items-center justify-center min-h-[44px] min-w-[76px] px-4 border-3 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
            :aria-expanded="mobileMenuOpen"
            aria-controls="mobile-nav-drawer"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            {{ mobileMenuOpen ? 'Close' : 'Menu' }}
          </button>
        </div>
      </div>

      <div
        v-if="mobileMenuOpen"
        id="mobile-nav-drawer"
        class="lg:hidden border-t-3 border-raw-ink py-3 bg-raw-bg"
      >
        <ul class="divide-y-2 divide-raw-ink">
          <li v-for="item in navItems" :key="item.id">
            <a
              :href="`#${item.id}`"
              :aria-current="activeSection === item.id ? 'true' : undefined"
              :class="[
                'flex items-center justify-between min-h-[48px] px-2 font-mono text-sm font-bold uppercase tracking-[0.1em]',
                activeSection === item.id
                  ? 'bg-raw-ink text-raw-bg'
                  : 'text-raw-ink hover:bg-raw-ink hover:text-raw-bg',
              ]"
              @click="mobileMenuOpen = false"
            >
              <span>{{ item.label }}</span>
              <span aria-hidden="true">{{ item.index }}</span>
            </a>
          </li>
        </ul>

        <div v-if="store.data.personal.cvUrl" class="pt-3 mt-2 border-t-3 border-raw-ink">
          <a
            :href="store.data.personal.cvUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="raw-btn-primary w-full"
            @click="mobileMenuOpen = false"
          >
            Open Resume PDF
          </a>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { usePortfolioStore } from '@/stores/portfolio'

defineOptions({ name: 'AppHeader' })

const store = usePortfolioStore()
const mobileMenuOpen = ref(false)
const activeSection = ref('hero')

const navItems = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'projects', label: 'Projects', index: '03' },
  { id: 'certifications', label: 'Certifications', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
]

let observer = null

const handleKeydown = (e) => {
  if (e.key === 'Escape' && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  const sectionIds = ['hero', ...navItems.map((i) => i.id)]
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      })
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
  )

  sectionIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  observer?.disconnect()
})
</script>
