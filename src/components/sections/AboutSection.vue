<template>
  <section id="about" class="border-b-3 border-raw-ink bg-raw-bg">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 md:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div class="lg:col-span-4">
          <p class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-muted mb-2">
            01 / Profile
          </p>
          <h2
            class="font-display text-raw-ink uppercase leading-[1.05]"
            style="font-size: clamp(1.85rem, 4vw, 3rem)"
          >
            Background &amp; Stack
          </h2>
        </div>

        <div class="lg:col-span-8 space-y-8">
          <p class="text-base sm:text-lg text-raw-ink leading-[1.65]">
            {{ store.data.about.description }}
          </p>

          <!-- Specification rows replace repetitive stat boxes -->
          <dl class="border-t-3 border-b-3 border-raw-ink divide-y-2 divide-raw-ink">
            <div class="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt class="font-mono text-xs font-bold uppercase tracking-wider text-raw-muted">
                University
              </dt>
              <dd class="sm:col-span-2 text-base font-semibold text-raw-ink">
                {{ store.data.about.university }}
              </dd>
            </div>
            <div class="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt class="font-mono text-xs font-bold uppercase tracking-wider text-raw-muted">
                Degree
              </dt>
              <dd class="sm:col-span-2 text-base font-semibold text-raw-ink">
                {{ store.data.about.degree }}
              </dd>
            </div>
            <div class="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt class="font-mono text-xs font-bold uppercase tracking-wider text-raw-muted">
                Primary Focus
              </dt>
              <dd class="sm:col-span-2 text-base font-semibold text-raw-ink">
                {{ store.data.about.focus }}
              </dd>
            </div>
            <div class="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt class="font-mono text-xs font-bold uppercase tracking-wider text-raw-muted">
                Verified Output
              </dt>
              <dd class="sm:col-span-2 font-mono text-sm text-raw-ink">
                {{ store.data.projects.length }} documented projects,
                {{ store.data.experience.length }} technical roles,
                {{ store.data.certifications.length }} certifications
              </dd>
            </div>
          </dl>

          <div>
            <h3 class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-ink mb-3">
              Core Technologies &amp; Tools
            </h3>
            <ul v-if="store.data.coreSkills?.length" class="flex flex-wrap gap-2">
              <li
                v-for="skill in store.data.coreSkills"
                :key="skill"
                class="px-3 py-1.5 border-2 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-wider"
              >
                {{ skill }}
              </li>
            </ul>
            <p v-else class="text-sm text-raw-muted">
              No technologies listed yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { usePortfolioStore } from '@/stores/portfolio'

const store = usePortfolioStore()
</script>
