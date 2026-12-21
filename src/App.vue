<script setup>
import { onMounted, onUnmounted } from 'vue'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import HiddenAdminModal from '@/components/admin/HiddenAdminModal.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import CertificationsSection from '@/components/sections/CertificationsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import { usePortfolioStore } from '@/stores/portfolio'
import '@/style.css'

const store = usePortfolioStore()

const checkSecretHash = () => {
  if (window.location.hash === '#manage') {
    store.openAdmin()
  }
}

const handleSecretShortcut = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
    e.preventDefault()
    store.openAdmin()
  }
}

onMounted(() => {
  store.initTheme()
  store.loadContent()
  store.checkSession()
  checkSecretHash()

  window.addEventListener('hashchange', checkSecretHash)
  window.addEventListener('keydown', handleSecretShortcut)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', checkSecretHash)
  window.removeEventListener('keydown', handleSecretShortcut)
})
</script>

<template>
  <div class="min-h-screen bg-raw-bg text-raw-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-3 focus:bg-raw-ink focus:text-raw-bg focus:border-3 focus:border-raw-link focus:font-mono focus:text-sm focus:uppercase"
    >
      Skip to main content
    </a>

    <Header />

    <div
      v-if="store.isLoading"
      role="status"
      aria-live="polite"
      class="bg-raw-sunken border-b-3 border-raw-ink px-4 py-2 text-center font-mono text-xs uppercase tracking-wider text-raw-ink"
    >
      Syncing latest portfolio entries...
    </div>

    <div
      v-else-if="store.lastError && !store.adminOpen"
      role="alert"
      class="bg-raw-bg border-b-3 border-raw-error px-4 py-3 text-center text-sm text-raw-error flex flex-wrap items-center justify-center gap-3"
    >
      <span>Could not sync live data ({{ store.lastError }}). Showing local snapshot.</span>
      <button
        type="button"
        class="px-3 py-1.5 min-h-[44px] border-2 border-raw-error bg-raw-bg text-raw-error font-mono text-xs uppercase font-bold hover:bg-raw-error hover:text-raw-bg"
        @click="store.loadContent()"
      >
        Retry sync
      </button>
    </div>

    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <ContactSection />
    </main>

    <Footer />
    <HiddenAdminModal />
  </div>
</template>
