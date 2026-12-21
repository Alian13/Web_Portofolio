<template>
  <footer class="bg-raw-bg border-t-5 border-raw-ink">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 md:py-10">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p class="font-display text-lg uppercase text-raw-ink">
            {{ store.data.personal.fullName || store.data.personal.name }}
          </p>
          <p class="text-sm text-raw-muted mt-1 select-none" @click="handleStealthTap">
            &copy; {{ new Date().getFullYear() }} {{ store.data.personal.location }}. Built with Vue 3.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono">
          <a href="#about" class="raw-hyperlink inline-flex items-center min-h-[44px]">About</a>
          <a href="#experience" class="raw-hyperlink inline-flex items-center min-h-[44px]">Experience</a>
          <a href="#projects" class="raw-hyperlink inline-flex items-center min-h-[44px]">Projects</a>
          <a href="#certifications" class="raw-hyperlink inline-flex items-center min-h-[44px]">Certifications</a>
          <a
            href="#hero"
            class="inline-flex items-center min-h-[44px] px-4 border-3 border-raw-ink bg-raw-bg text-raw-ink font-bold uppercase text-xs tracking-[0.1em] hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
          >
            Back to top
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { usePortfolioStore } from '@/stores/portfolio'

defineOptions({ name: 'AppFooter' })

const store = usePortfolioStore()

let tapCount = 0
let tapResetTimer = null

const handleStealthTap = () => {
  tapCount++
  if (tapResetTimer) window.clearTimeout(tapResetTimer)
  if (tapCount >= 5) {
    tapCount = 0
    store.openAdmin()
    return
  }
  tapResetTimer = window.setTimeout(() => {
    tapCount = 0
  }, 1500)
}
</script>
