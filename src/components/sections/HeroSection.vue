<template>
  <section id="hero" class="border-b-3 border-raw-ink bg-raw-bg">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-10 md:py-16 lg:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-7 order-2 lg:order-1">
          <p class="font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-raw-muted mb-4">
            {{ roleSummary }} / {{ store.data.personal.location }}
          </p>

          <h1
            class="font-display text-raw-ink uppercase leading-[0.98] tracking-tight mb-6"
            style="font-size: clamp(2.5rem, 6vw, 4.25rem)"
          >
            {{ store.data.personal.fullName || store.data.personal.name }}
          </h1>

          <p class="text-base sm:text-lg text-raw-muted leading-[1.65] max-w-2xl mb-8">
            {{ store.data.personal.bio }}
          </p>

          <div class="flex flex-col sm:flex-row gap-3 mb-8">
            <a href="#projects" class="raw-btn-primary">
              Inspect Projects
            </a>
            <a href="#contact" class="raw-btn-secondary">
              Get In Touch
            </a>
          </div>

          <div class="pt-6 border-t-3 border-raw-ink flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono">
            <span class="uppercase font-bold text-raw-ink">Profiles:</span>
            <a
              v-if="store.data.social.github"
              :href="store.data.social.github"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-hyperlink inline-flex items-center min-h-[44px]"
            >
              GitHub
            </a>
            <a
              v-if="store.data.social.linkedin"
              :href="store.data.social.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-hyperlink inline-flex items-center min-h-[44px]"
            >
              LinkedIn
            </a>
            <a
              v-if="store.data.social.instagram"
              :href="store.data.social.instagram"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-hyperlink inline-flex items-center min-h-[44px]"
            >
              Instagram
            </a>
            <a :href="`mailto:${store.data.personal.email}`" class="raw-hyperlink inline-flex items-center min-h-[44px]">
              {{ store.data.personal.email }}
            </a>
          </div>
        </div>

        <div class="lg:col-span-5 order-1 lg:order-2">
          <figure class="border-5 border-raw-ink bg-raw-sunken">
            <div class="bg-raw-sunken flex items-end justify-center pt-6 px-4 overflow-hidden">
              <img
                :src="profileImage"
                :alt="`Portrait of ${store.data.personal.fullName || store.data.personal.name}`"
                fetchpriority="high"
                width="385"
                height="460"
                class="w-full max-w-[300px] sm:max-w-[340px] h-auto object-contain block"
              />
            </div>
            <figcaption
              class="border-t-3 border-raw-ink bg-raw-ink text-raw-bg px-4 py-3 flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider"
            >
              <span>{{ store.data.about.university }}</span>
              <span>{{ store.data.about.degree }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { usePortfolioStore } from '@/stores/portfolio'

const store = usePortfolioStore()
const profileImage = `${import.meta.env.BASE_URL}profile.png`

const roleSummary = computed(() => {
  const titles = store.data.personal.title || []
  return titles.length ? titles.join(' · ') : 'Informatics Student'
})
</script>
