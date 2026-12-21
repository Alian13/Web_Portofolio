<template>
  <dialog
    ref="dialogRef"
    aria-labelledby="cms-dialog-title"
    class="raw-dialog !max-w-4xl"
    @close="handleClose"
  >
    <div class="bg-raw-bg text-raw-ink min-h-[440px] flex flex-col">
      <div
        class="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b-3 border-raw-ink bg-raw-bg sticky top-0 z-20"
      >
        <div>
          <h1 id="cms-dialog-title" class="font-display text-lg sm:text-xl uppercase text-raw-ink">
            Portfolio Manager
          </h1>
          <p class="font-mono text-xs text-raw-muted mt-0.5">
            <span v-if="store.isSupabaseConfigured && store.isAuthenticated">
              Verified: Supabase Live ({{ store.user.email }})
            </span>
            <span v-else-if="store.isSupabaseConfigured">
              Locked: Supabase Admin Sign-In Required
            </span>
            <span v-else-if="store.isAuthenticated">
              Verified: Local Preview Session
            </span>
            <span v-else>
              Locked: Verification Required
            </span>
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button
            v-if="store.isAuthenticated"
            type="button"
            class="min-h-[44px] px-4 border-3 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-wider hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
            @click="handleSignOut"
          >
            Lock / Sign Out
          </button>
          <button
            type="button"
            class="min-h-[44px] px-4 border-3 border-raw-ink bg-raw-ink text-raw-bg font-mono text-xs font-bold uppercase tracking-wider hover:bg-raw-bg hover:text-raw-ink transition-colors duration-100"
            @click="closeModal"
          >
            Close [ESC]
          </button>
        </div>
      </div>

      <div
        v-if="!store.isAuthenticated"
        class="flex-1 flex items-center justify-center p-6 sm:p-10"
      >
        <div
          v-if="!store.isSupabaseConfigured && !store.hasLocalPassHash"
          class="w-full max-w-md border-3 border-raw-ink p-6 space-y-4 bg-raw-sunken"
        >
          <h2 class="font-display text-xl uppercase text-raw-ink">Manager Locked</h2>
          <p class="text-sm text-raw-ink leading-relaxed">
            Editing is disabled until authentication is configured. No default password is stored
            in the source code.
          </p>
          <ul class="space-y-2 text-xs font-mono text-raw-muted border-t-2 border-raw-ink pt-3">
            <li>
              1. Production (recommended): Set <strong class="text-raw-ink">VITE_SUPABASE_URL</strong>
              and <strong class="text-raw-ink">VITE_SUPABASE_ANON_KEY</strong> in
              <strong class="text-raw-ink">.env</strong>, then run
              <strong class="text-raw-ink">supabase/schema.sql</strong>.
            </li>
            <li>
              2. Localhost only: Set <strong class="text-raw-ink">VITE_LOCAL_ADMIN_PASS_HASH</strong>
              (SHA-256 hex) in <strong class="text-raw-ink">.env</strong>.
            </li>
          </ul>
        </div>

        <form v-else class="w-full max-w-sm space-y-4" @submit.prevent="handleSignIn">
          <div class="mb-6">
            <h2 class="font-display text-2xl uppercase text-raw-ink mb-2">Verify Access</h2>
            <p class="text-sm text-raw-muted">
              <span v-if="store.isSupabaseConfigured">
                Sign in with your verified Supabase admin credentials before editing.
              </span>
              <span v-else>
                Enter your local passphrase to unlock this browser preview session.
              </span>
            </p>
          </div>

          <div v-if="store.isSupabaseConfigured">
            <label for="cms-email" class="raw-label">Admin Email</label>
            <input
              id="cms-email"
              v-model="authEmail"
              type="email"
              required
              autocomplete="username"
              placeholder="alianputratama@gmail.com"
              class="raw-input"
            />
          </div>

          <div>
            <label for="cms-password" class="raw-label">
              {{ store.isSupabaseConfigured ? 'Password' : 'Passphrase' }}
            </label>
            <input
              id="cms-password"
              v-model="authPassword"
              type="password"
              required
              autocomplete="current-password"
              placeholder="Enter password"
              class="raw-input"
            />
          </div>

          <p
            v-if="store.lastError"
            role="alert"
            class="text-sm text-raw-error border-3 border-raw-error px-3 py-2 bg-raw-bg font-mono"
          >
            Error: {{ store.lastError }}
          </p>

          <button
            type="submit"
            :disabled="authLoading"
            class="raw-btn-primary w-full disabled:bg-raw-disabledBg disabled:text-raw-muted disabled:border-raw-disabledBorder"
          >
            {{ authLoading ? 'Verifying...' : 'Unlock Manager' }}
          </button>
        </form>
      </div>

      <template v-else>
        <div
          v-if="!store.isSupabaseConfigured"
          class="mx-5 sm:mx-6 mt-5 px-4 py-3 border-3 border-raw-ink bg-raw-sunken text-xs sm:text-sm text-raw-ink leading-relaxed"
        >
          <strong>Local Preview Mode:</strong> Changes save to this browser only. Add
          <code class="font-mono font-bold">VITE_SUPABASE_URL</code> and
          <code class="font-mono font-bold">VITE_SUPABASE_ANON_KEY</code> in
          <code class="font-mono font-bold">.env</code> and run
          <code class="font-mono font-bold">supabase/schema.sql</code> to publish live to all
          visitors.
        </div>

        <div
          class="flex gap-2 px-5 sm:px-6 pt-5 pb-4 border-b-3 border-raw-ink overflow-x-auto"
          role="tablist"
          aria-label="Portfolio content sections"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.id"
            :class="[
              'min-h-[44px] px-4 border-2 border-raw-ink font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-100',
              activeTab === tab.id
                ? 'bg-raw-ink text-raw-bg'
                : 'bg-raw-bg text-raw-ink hover:bg-raw-ink hover:text-raw-bg',
            ]"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="p-5 sm:p-6 space-y-6 flex-1 overflow-y-auto">
          <div v-if="activeTab === 'profile'" class="space-y-6">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label for="cms-name" class="raw-label">Display Name</label>
                <input id="cms-name" v-model="draft.personal.name" type="text" class="raw-input" />
              </div>
              <div>
                <label for="cms-fullname" class="raw-label">Full Name</label>
                <input
                  id="cms-fullname"
                  v-model="draft.personal.fullName"
                  type="text"
                  class="raw-input"
                />
              </div>
              <div>
                <label for="cms-location" class="raw-label">Location</label>
                <input
                  id="cms-location"
                  v-model="draft.personal.location"
                  type="text"
                  class="raw-input"
                />
              </div>
              <div>
                <label for="cms-contact-email" class="raw-label">Email</label>
                <input
                  id="cms-contact-email"
                  v-model="draft.personal.email"
                  type="email"
                  class="raw-input"
                />
              </div>
              <div class="sm:col-span-2">
                <label for="cms-cv" class="raw-label">Resume / CV URL</label>
                <input id="cms-cv" v-model="draft.personal.cvUrl" type="url" class="raw-input" />
              </div>
              <div class="sm:col-span-2">
                <label for="cms-titles" class="raw-label">Role Titles (comma separated)</label>
                <input id="cms-titles" v-model="titlesText" type="text" class="raw-input" />
              </div>
              <div class="sm:col-span-2">
                <label for="cms-bio" class="raw-label">Hero Bio</label>
                <textarea id="cms-bio" v-model="draft.personal.bio" rows="3" class="raw-input" />
              </div>
            </div>

            <div class="pt-5 border-t-3 border-raw-ink grid sm:grid-cols-2 gap-4">
              <div>
                <label for="cms-uni" class="raw-label">University</label>
                <input
                  id="cms-uni"
                  v-model="draft.about.university"
                  type="text"
                  class="raw-input"
                />
              </div>
              <div>
                <label for="cms-degree" class="raw-label">Degree</label>
                <input id="cms-degree" v-model="draft.about.degree" type="text" class="raw-input" />
              </div>
              <div class="sm:col-span-2">
                <label for="cms-focus" class="raw-label">Primary Focus</label>
                <input id="cms-focus" v-model="draft.about.focus" type="text" class="raw-input" />
              </div>
              <div class="sm:col-span-2">
                <label for="cms-about-desc" class="raw-label">About Description</label>
                <textarea
                  id="cms-about-desc"
                  v-model="draft.about.description"
                  rows="3"
                  class="raw-input"
                />
              </div>
              <div class="sm:col-span-2">
                <label for="cms-skills" class="raw-label">Core Technologies (comma separated)</label>
                <input id="cms-skills" v-model="coreSkillsText" type="text" class="raw-input" />
              </div>
            </div>

            <div class="pt-5 border-t-3 border-raw-ink grid sm:grid-cols-3 gap-4">
              <div>
                <label for="cms-github" class="raw-label">GitHub URL</label>
                <input id="cms-github" v-model="draft.social.github" type="url" class="raw-input" />
              </div>
              <div>
                <label for="cms-linkedin" class="raw-label">LinkedIn URL</label>
                <input
                  id="cms-linkedin"
                  v-model="draft.social.linkedin"
                  type="url"
                  class="raw-input"
                />
              </div>
              <div>
                <label for="cms-instagram" class="raw-label">Instagram URL</label>
                <input
                  id="cms-instagram"
                  v-model="draft.social.instagram"
                  type="url"
                  class="raw-input"
                />
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'projects'" class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <p class="font-mono text-xs font-bold uppercase text-raw-muted">
                Total: {{ draft.projects.length }} projects
              </p>
              <button type="button" class="raw-btn-primary !min-h-[44px] !py-2" @click="addProject">
                + Add Project
              </button>
            </div>

            <div
              v-for="(proj, idx) in draft.projects"
              :key="proj.id"
              class="p-4 sm:p-5 border-3 border-raw-ink bg-raw-bg space-y-4"
            >
              <div class="flex items-center justify-between gap-2 pb-3 border-b-2 border-raw-ink">
                <span class="font-mono text-xs font-bold uppercase text-raw-ink">
                  #{{ idx + 1 }} {{ proj.title || 'Untitled Project' }}
                </span>
                <button
                  type="button"
                  class="min-h-[44px] px-3 border-3 border-raw-error bg-raw-error text-raw-bg font-mono text-xs font-bold uppercase hover:bg-raw-ink hover:text-raw-bg hover:border-raw-ink transition-colors duration-100"
                  @click="removeProject(idx)"
                >
                  Delete
                </button>
              </div>

              <div class="grid sm:grid-cols-2 gap-3">
                <div>
                  <label :for="`proj-title-${proj.id}`" class="raw-label">Title</label>
                  <input
                    :id="`proj-title-${proj.id}`"
                    v-model="proj.title"
                    type="text"
                    class="raw-input"
                  />
                </div>
                <div>
                  <label :for="`proj-cat-${proj.id}`" class="raw-label">Category</label>
                  <input
                    :id="`proj-cat-${proj.id}`"
                    v-model="proj.category"
                    type="text"
                    placeholder="Full-Stack / Cybersecurity / AI / ML"
                    class="raw-input"
                  />
                </div>
                <div>
                  <label :for="`proj-gh-${proj.id}`" class="raw-label">GitHub URL (optional)</label>
                  <input
                    :id="`proj-gh-${proj.id}`"
                    v-model="proj.github"
                    type="url"
                    class="raw-input"
                  />
                </div>
                <div>
                  <label :for="`proj-demo-${proj.id}`" class="raw-label">Live URL (optional)</label>
                  <input
                    :id="`proj-demo-${proj.id}`"
                    v-model="proj.demo"
                    type="url"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label :for="`proj-img-${proj.id}`" class="raw-label">
                    Image URL or File Upload
                  </label>
                  <div class="flex flex-col sm:flex-row gap-2">
                    <input
                      :id="`proj-img-${proj.id}`"
                      v-model="proj.image"
                      type="text"
                      placeholder="https://..."
                      class="raw-input flex-1"
                    />
                    <label
                      :for="`proj-upload-${proj.id}`"
                      class="raw-btn-secondary !min-h-[44px] !py-2 shrink-0"
                    >
                      Upload Image
                      <input
                        :id="`proj-upload-${proj.id}`"
                        type="file"
                        accept="image/*"
                        class="sr-only"
                        @change="(e) => handleProjectImageUpload(e, idx)"
                      />
                    </label>
                  </div>
                </div>
                <div class="sm:col-span-2">
                  <label :for="`proj-desc-${proj.id}`" class="raw-label">Description</label>
                  <textarea
                    :id="`proj-desc-${proj.id}`"
                    v-model="proj.description"
                    rows="2"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label :for="`proj-tech-${proj.id}`" class="raw-label">
                    Technologies (comma separated)
                  </label>
                  <input
                    :id="`proj-tech-${proj.id}`"
                    :value="(proj.technologies || []).join(', ')"
                    type="text"
                    class="raw-input"
                    @input="proj.technologies = splitComma($event.target.value)"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label :for="`proj-req-${proj.id}`" class="raw-label">
                    Key Features (one per line)
                  </label>
                  <textarea
                    :id="`proj-req-${proj.id}`"
                    :value="(proj.requirements || []).join('\n')"
                    rows="3"
                    class="raw-input"
                    @input="proj.requirements = splitLines($event.target.value)"
                  />
                </div>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'experience'" class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <p class="font-mono text-xs font-bold uppercase text-raw-muted">
                Total: {{ draft.experience.length }} roles
              </p>
              <button
                type="button"
                class="raw-btn-primary !min-h-[44px] !py-2"
                @click="addExperience"
              >
                + Add Experience
              </button>
            </div>

            <div
              v-for="(exp, idx) in draft.experience"
              :key="exp.id"
              class="p-4 sm:p-5 border-3 border-raw-ink bg-raw-bg space-y-4"
            >
              <div class="flex items-center justify-between gap-2 pb-3 border-b-2 border-raw-ink">
                <span class="font-mono text-xs font-bold uppercase text-raw-ink">
                  #{{ idx + 1 }} {{ exp.title || 'Untitled Role' }}
                </span>
                <button
                  type="button"
                  class="min-h-[44px] px-3 border-3 border-raw-error bg-raw-error text-raw-bg font-mono text-xs font-bold uppercase hover:bg-raw-ink hover:text-raw-bg hover:border-raw-ink transition-colors duration-100"
                  @click="removeExperience(idx)"
                >
                  Delete
                </button>
              </div>

              <div class="grid sm:grid-cols-2 gap-3">
                <div>
                  <label :for="`exp-title-${exp.id}`" class="raw-label">Role Title</label>
                  <input
                    :id="`exp-title-${exp.id}`"
                    v-model="exp.title"
                    type="text"
                    class="raw-input"
                  />
                </div>
                <div>
                  <label :for="`exp-date-${exp.id}`" class="raw-label">Date Range</label>
                  <input
                    :id="`exp-date-${exp.id}`"
                    v-model="exp.date"
                    type="text"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label :for="`exp-company-${exp.id}`" class="raw-label">Organization</label>
                  <input
                    :id="`exp-company-${exp.id}`"
                    v-model="exp.company"
                    type="text"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label :for="`exp-desc-${exp.id}`" class="raw-label">Description</label>
                  <textarea
                    :id="`exp-desc-${exp.id}`"
                    v-model="exp.description"
                    rows="2"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label :for="`exp-hl-${exp.id}`" class="raw-label">
                    Highlights (one per line)
                  </label>
                  <textarea
                    :id="`exp-hl-${exp.id}`"
                    :value="(exp.highlights || []).join('\n')"
                    rows="3"
                    class="raw-input"
                    @input="exp.highlights = splitLines($event.target.value)"
                  />
                </div>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'certifications'" class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <p class="font-mono text-xs font-bold uppercase text-raw-muted">
                Total: {{ draft.certifications.length }} certifications
              </p>
              <button
                type="button"
                class="raw-btn-primary !min-h-[44px] !py-2"
                @click="addCertification"
              >
                + Add Certification
              </button>
            </div>

            <div
              v-for="(cert, idx) in draft.certifications"
              :key="cert.id"
              class="p-4 sm:p-5 border-3 border-raw-ink bg-raw-bg space-y-4"
            >
              <div class="flex items-center justify-between gap-2 pb-3 border-b-2 border-raw-ink">
                <span class="font-mono text-xs font-bold uppercase text-raw-ink">
                  #{{ idx + 1 }}
                </span>
                <button
                  type="button"
                  class="min-h-[44px] px-3 border-3 border-raw-error bg-raw-error text-raw-bg font-mono text-xs font-bold uppercase hover:bg-raw-ink hover:text-raw-bg hover:border-raw-ink transition-colors duration-100"
                  @click="removeCertification(idx)"
                >
                  Delete
                </button>
              </div>
              <div class="grid sm:grid-cols-3 gap-3">
                <div class="sm:col-span-2">
                  <label :for="`cert-title-${cert.id}`" class="raw-label">Title</label>
                  <input
                    :id="`cert-title-${cert.id}`"
                    v-model="cert.title"
                    type="text"
                    class="raw-input"
                  />
                </div>
                <div>
                  <label :for="`cert-date-${cert.id}`" class="raw-label">Year</label>
                  <input
                    :id="`cert-date-${cert.id}`"
                    v-model="cert.date"
                    type="text"
                    placeholder="2026"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-3">
                  <label :for="`cert-issuer-${cert.id}`" class="raw-label">Issuer</label>
                  <input
                    :id="`cert-issuer-${cert.id}`"
                    v-model="cert.issuer"
                    type="text"
                    class="raw-input"
                  />
                </div>
                <div class="sm:col-span-3">
                  <label :for="`cert-url-${cert.id}`" class="raw-label">
                    Certificate Link (Google Drive / URL)
                  </label>
                  <input
                    :id="`cert-url-${cert.id}`"
                    v-model="cert.credentialUrl"
                    type="url"
                    placeholder="https://drive.google.com/file/d/.../view"
                    class="raw-input"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t-3 border-raw-ink bg-raw-bg sticky bottom-0 z-20"
        >
          <div class="flex flex-wrap items-center gap-3">
            <button
              type="button"
              class="min-h-[44px] px-3 font-mono text-xs font-bold uppercase underline text-raw-ink hover:bg-raw-ink hover:text-raw-bg hover:no-underline"
              @click="handleReset"
            >
              Reset Default
            </button>
            <span
              v-if="statusMessage"
              role="status"
              aria-live="polite"
              class="font-mono text-xs font-bold text-raw-success"
            >
              {{ statusMessage }}
            </span>
            <span
              v-else-if="store.lastError"
              role="alert"
              class="font-mono text-xs font-bold text-raw-error"
            >
              {{ store.lastError }}
            </span>
          </div>

          <div class="flex items-center gap-2.5">
            <button
              type="button"
              class="raw-btn-secondary !min-h-[44px] !py-2"
              @click="closeModal"
            >
              Cancel
            </button>
            <button
              type="button"
              :disabled="store.isSaving"
              class="raw-btn-primary !min-h-[44px] !py-2 disabled:bg-raw-disabledBg disabled:text-raw-muted disabled:border-raw-disabledBorder"
              @click="handleSave"
            >
              {{ store.isSaving ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </div>
      </template>
    </div>
  </dialog>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { usePortfolioStore } from '@/stores/portfolio'

const store = usePortfolioStore()
const dialogRef = ref(null)
const activeTab = ref('profile')
const authEmail = ref('')
const authPassword = ref('')
const authLoading = ref(false)
const statusMessage = ref('')

// Use JSON round-trip instead of structuredClone because Pinia state is a Vue reactive Proxy.
const cloneData = (obj) => JSON.parse(JSON.stringify(obj))

const draft = ref(cloneData(store.data))

const tabs = [
  { id: 'profile', label: 'Profile & About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
]

const splitComma = (str) =>
  str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

const splitLines = (str) =>
  str
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

const titlesText = computed({
  get: () => (draft.value.personal.title || []).join(', '),
  set: (val) => {
    draft.value.personal.title = splitComma(val)
  },
})

const coreSkillsText = computed({
  get: () => (draft.value.coreSkills || []).join(', '),
  set: (val) => {
    draft.value.coreSkills = splitComma(val)
  },
})

watch(
  () => store.adminOpen,
  async (open) => {
    if (open) {
      draft.value = cloneData(store.data)
      statusMessage.value = ''
      await nextTick()
      if (dialogRef.value && !dialogRef.value.open) {
        dialogRef.value.showModal()
      }
    } else if (dialogRef.value?.open) {
      dialogRef.value.close()
    }
  },
)

const closeModal = () => {
  store.closeAdmin()
}

const handleClose = () => {
  if (store.adminOpen) {
    store.closeAdmin()
  }
}

const handleSignIn = async () => {
  authLoading.value = true
  const ok = await store.signIn(authEmail.value, authPassword.value)
  authLoading.value = false
  if (ok) {
    authPassword.value = ''
    draft.value = cloneData(store.data)
  }
}

const handleSignOut = async () => {
  await store.signOut()
}

const addProject = () => {
  const nextId = Math.max(0, ...draft.value.projects.map((p) => Number(p.id) || 0)) + 1
  draft.value.projects.unshift({
    id: nextId,
    title: '',
    category: 'Full-Stack',
    description: '',
    image: '',
    technologies: [],
    requirements: [],
    github: '',
    demo: '',
  })
}

const removeProject = (idx) => {
  draft.value.projects.splice(idx, 1)
}

const handleProjectImageUpload = async (event, idx) => {
  const file = event.target.files?.[0]
  if (!file) return
  const url = await store.uploadImage(file)
  if (url) {
    draft.value.projects[idx].image = url
    statusMessage.value = 'Image uploaded.'
  }
}

const addExperience = () => {
  const nextId = Math.max(0, ...draft.value.experience.map((e) => Number(e.id) || 0)) + 1
  draft.value.experience.unshift({
    id: nextId,
    title: '',
    company: '',
    date: String(new Date().getFullYear()),
    description: '',
    highlights: [],
  })
}

const removeExperience = (idx) => {
  draft.value.experience.splice(idx, 1)
}

const addCertification = () => {
  const nextId = Math.max(0, ...draft.value.certifications.map((c) => Number(c.id) || 0)) + 1
  draft.value.certifications.unshift({
    id: nextId,
    title: '',
    issuer: '',
    date: String(new Date().getFullYear()),
    credentialUrl: '',
  })
}

const removeCertification = (idx) => {
  draft.value.certifications.splice(idx, 1)
}

const handleSave = async () => {
  statusMessage.value = ''
  const ok = await store.saveContent(draft.value)
  if (ok) {
    statusMessage.value = store.isSupabaseConfigured
      ? 'Saved and published live.'
      : 'Saved to local browser storage.'
  }
}

const handleReset = async () => {
  await store.resetToDefault()
  draft.value = cloneData(store.data)
  statusMessage.value = 'Reset to default content.'
}
</script>

<style scoped>
.raw-label {
  @apply block font-display text-xs uppercase tracking-wider text-raw-ink mb-1.5;
}

.raw-input {
  @apply w-full min-h-[44px] px-3 py-2.5 bg-raw-sunken text-raw-ink border-3 border-raw-ink font-mono text-sm placeholder:text-raw-subtle hover:bg-raw-hover focus:border-5 focus:bg-raw-bg transition-colors duration-100;
}
</style>
