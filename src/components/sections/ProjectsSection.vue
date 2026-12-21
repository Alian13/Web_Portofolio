<template>
  <section id="projects" class="raw-inverted bg-raw-panelBg text-raw-panelInk border-b-5 border-raw-ink">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-14 md:py-24">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
        <div>
          <p class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-panelMuted mb-2">
            03 / Deliverables
          </p>
          <h2
            class="font-display text-raw-panelInk uppercase leading-[1.05]"
            style="font-size: clamp(1.85rem, 4vw, 3rem)"
          >
            Selected Projects
          </h2>
        </div>

        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            :aria-pressed="activeCategory === cat"
            :class="[
              'min-h-[44px] px-4 py-2 border-2 border-raw-panelInk font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-100',
              activeCategory === cat
                ? 'bg-raw-panelInk text-raw-panelBg'
                : 'bg-raw-panelBg text-raw-panelInk hover:bg-raw-panelInk hover:text-raw-panelBg',
            ]"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Empty state for filters or empty dataset (R-27) -->
      <div v-if="!filteredProjects.length" class="border-3 border-raw-panelInk p-8 sm:p-10 text-center">
        <p class="font-mono text-sm text-raw-panelMuted mb-5">
          No projects match the "{{ activeCategory }}" category.
        </p>
        <button
          type="button"
          class="raw-btn-inverted"
          @click="activeCategory = 'All'"
        >
          Show All Projects
        </button>
      </div>

      <div v-else class="space-y-8">
        <!-- Lead project spotlight breaks grid uniformity to mark flagship work (R-14) -->
        <article
          v-if="leadProject"
          class="border-5 border-raw-panelInk bg-raw-panelBg grid grid-cols-1 lg:grid-cols-12"
        >
          <div class="lg:col-span-7 border-b-3 lg:border-b-0 lg:border-r-3 border-raw-panelInk bg-raw-sunken">
            <img
              v-if="leadProject.image"
              :src="leadProject.image"
              :alt="leadProject.title"
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
              class="w-full aspect-[16/10] object-cover object-top block"
            />
            <div
              v-else
              class="w-full aspect-[16/10] flex items-center justify-center bg-raw-panelBg text-raw-panelMuted font-mono text-xs uppercase"
            >
              No preview image provided
            </div>
          </div>

          <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="px-2.5 py-1 bg-raw-panelInk text-raw-panelBg font-mono text-xs font-bold uppercase tracking-wider">
                  Featured / 01
                </span>
                <span
                  v-if="leadProject.category"
                  class="px-2.5 py-1 border-2 border-raw-panelInk font-mono text-xs uppercase tracking-wider text-raw-panelInk"
                >
                  {{ leadProject.category }}
                </span>
              </div>

              <h3 class="font-display text-2xl sm:text-3xl text-raw-panelInk leading-tight mb-3">
                {{ leadProject.title }}
              </h3>

              <p class="text-sm sm:text-base text-raw-panelMuted leading-relaxed mb-5">
                {{ leadProject.description }}
              </p>

              <ul class="flex flex-wrap gap-1.5">
                <li
                  v-for="tech in (leadProject.technologies || []).slice(0, 5)"
                  :key="tech"
                  class="px-2 py-1 border border-raw-panelMuted font-mono text-[11px] uppercase text-raw-panelInk"
                >
                  {{ tech }}
                </li>
              </ul>
            </div>

            <button
              type="button"
              class="raw-btn-inverted w-full"
              @click="openProjectDetail(leadProject)"
            >
              Inspect Case Details
            </button>
          </div>
        </article>

        <!-- Remaining projects: 1-col mobile, 2-col tablet, 3-col desktop -->
        <div v-if="secondaryProjects.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="project in secondaryProjects"
            :key="project.id"
            class="border-3 border-raw-panelInk bg-raw-panelBg flex flex-col"
          >
            <div class="border-b-3 border-raw-panelInk bg-raw-sunken">
              <img
                v-if="project.image"
                :src="project.image"
                :alt="project.title"
                width="640"
                height="400"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-top block"
              />
              <div
                v-else
                class="w-full aspect-[16/10] flex items-center justify-center bg-raw-panelBg text-raw-panelMuted font-mono text-xs uppercase"
              >
                No preview image
              </div>
            </div>

            <div class="p-5 sm:p-6 flex flex-col flex-1">
              <div class="flex items-center justify-between gap-2 mb-3">
                <span
                  v-if="project.category"
                  class="font-mono text-[11px] font-bold uppercase tracking-wider text-raw-panelMuted"
                >
                  {{ project.category }}
                </span>
                <span
                  v-if="project.status"
                  class="px-2 py-0.5 border border-raw-panelInk font-mono text-[11px] uppercase text-raw-panelInk"
                >
                  {{ project.status }}
                </span>
              </div>

              <h3 class="font-display text-xl text-raw-panelInk leading-snug mb-2">
                {{ project.title }}
              </h3>

              <p class="text-sm text-raw-panelMuted leading-relaxed line-clamp-3 mb-5 flex-1">
                {{ project.description }}
              </p>

              <ul class="flex flex-wrap gap-1.5 mb-5">
                <li
                  v-for="tech in (project.technologies || []).slice(0, 3)"
                  :key="tech"
                  class="px-2 py-0.5 border border-raw-panelMuted font-mono text-[11px] uppercase text-raw-panelInk"
                >
                  {{ tech }}
                </li>
                <li
                  v-if="(project.technologies || []).length > 3"
                  class="px-2 py-0.5 font-mono text-[11px] text-raw-panelMuted"
                >
                  +{{ project.technologies.length - 3 }}
                </li>
              </ul>

              <button
                type="button"
                class="raw-btn-inverted w-full"
                @click="openProjectDetail(project)"
              >
                Inspect Details
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>

    <dialog
      ref="dialogRef"
      closedby="any"
      aria-labelledby="project-dialog-title"
      class="raw-dialog"
      @close="handleNativeClose"
    >
      <div v-if="selectedProject">
        <div
          class="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b-3 border-raw-ink bg-raw-bg sticky top-0 z-10"
        >
          <span class="font-mono text-xs font-bold uppercase tracking-wider text-raw-muted">
            {{ selectedProject.category || 'Project Specification' }}
          </span>
          <button
            ref="closeBtnRef"
            type="button"
            autofocus
            class="min-h-[44px] px-4 border-3 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-wider hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
            @click="requestCloseDialog"
          >
            Close [ESC]
          </button>
        </div>

        <div v-if="selectedProject.image" class="border-b-3 border-raw-ink bg-raw-sunken">
          <img
            :src="selectedProject.image"
            :alt="selectedProject.title"
            width="960"
            height="540"
            class="w-full aspect-[16/9] object-cover object-top block"
          />
        </div>

        <div class="p-6 sm:p-8 space-y-6">
          <div>
            <h1 id="project-dialog-title" class="font-display text-2xl sm:text-3xl text-raw-ink leading-tight mb-3">
              {{ selectedProject.title }}
            </h1>
            <p class="text-base text-raw-muted leading-relaxed">
              {{ selectedProject.description }}
            </p>
          </div>

          <div v-if="selectedProject.requirements?.length" class="pt-5 border-t-3 border-raw-ink">
            <h2 class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-ink mb-4">
              Delivered Features &amp; Scope
            </h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <li
                v-for="req in selectedProject.requirements"
                :key="req"
                class="flex items-start gap-2.5 text-sm text-raw-ink leading-relaxed"
              >
                <span class="font-mono font-bold shrink-0" aria-hidden="true">/</span>
                <span>{{ req }}</span>
              </li>
            </ul>
          </div>

          <div class="pt-5 border-t-3 border-raw-ink">
            <h2 class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-ink mb-3">
              Stack
            </h2>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="tech in selectedProject.technologies"
                :key="tech"
                class="px-3 py-1 border-2 border-raw-ink font-mono text-xs font-bold uppercase text-raw-ink"
              >
                {{ tech }}
              </li>
            </ul>
          </div>

          <div
            v-if="selectedProject.github || selectedProject.demo"
            class="flex flex-col sm:flex-row gap-3 pt-5 border-t-3 border-raw-ink"
          >
            <a
              v-if="selectedProject.github"
              :href="selectedProject.github"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-btn-secondary flex-1"
            >
              Open GitHub Repository
            </a>
            <a
              v-if="selectedProject.demo"
              :href="selectedProject.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-btn-primary flex-1"
            >
              Open Live Site
            </a>
          </div>
        </div>
      </div>
    </dialog>
  </section>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { usePortfolioStore } from '@/stores/portfolio'

const store = usePortfolioStore()
const dialogRef = ref(null)
const closeBtnRef = ref(null)
const selectedProject = ref(null)
const activeCategory = ref('All')

const projects = computed(() =>
  store.data.projects.map((project) => ({
    ...project,
    requirements: project.requirements || [],
  })),
)

const categories = computed(() => {
  const unique = new Set(projects.value.map((p) => p.category).filter(Boolean))
  return ['All', ...unique]
})

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return projects.value
  return projects.value.filter((p) => p.category === activeCategory.value)
})

const leadProject = computed(() => filteredProjects.value[0] || null)
const secondaryProjects = computed(() => filteredProjects.value.slice(1))

// Feature probe for discrete display transitions (Firefox top-layer exit fallback)
let supportsDisplayTransition
const canTransitionDisplay = () => {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  const initialDisplay = getComputedStyle(probe).display
  probe.style.display = 'none'
  supportsDisplayTransition =
    initialDisplay === 'block' && getComputedStyle(probe).display === 'block'
  probe.remove()
  return supportsDisplayTransition
}

const supportsTopLayerExit = () =>
  Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay()

const openProjectDetail = async (project) => {
  selectedProject.value = project
  await nextTick()
  const dialog = dialogRef.value
  if (!dialog || dialog.open) return
  dialog.removeAttribute('data-closing')
  dialog.showModal()
  closeBtnRef.value?.focus()
}

const requestCloseDialog = async () => {
  const dialog = dialogRef.value
  if (!dialog || !dialog.open) return

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '')
    const animations = dialog.getAnimations({ subtree: true })
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 300)),
      ])
    }
    if (!dialog.hasAttribute('data-closing')) return
    dialog.removeAttribute('data-closing')
  }

  dialog.close()
}

const handleNativeClose = () => {
  const dialog = dialogRef.value
  if (dialog) {
    dialog.returnValue = ''
    dialog.removeAttribute('data-closing')
  }
  selectedProject.value = null
}

let cleanupDialogListeners = null

onMounted(() => {
  const dialog = dialogRef.value
  if (!dialog) return

  const handleCancel = (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault()
      requestCloseDialog()
    }
  }
  dialog.addEventListener('cancel', handleCancel)

  // Light-dismiss fallback for browsers without native closedby support
  let pressedOutside = false
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }
  const handlePointerDown = (e) => {
    pressedOutside = isOutside(e)
  }
  const handlePointerUp = (e) => {
    if (pressedOutside && isOutside(e)) {
      requestCloseDialog()
    }
    pressedOutside = false
  }

  const needsClosedByFallback = !('closedBy' in HTMLDialogElement.prototype)
  if (needsClosedByFallback) {
    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
  }

  cleanupDialogListeners = () => {
    dialog.removeEventListener('cancel', handleCancel)
    if (needsClosedByFallback) {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }
})

onUnmounted(() => {
  cleanupDialogListeners?.()
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
