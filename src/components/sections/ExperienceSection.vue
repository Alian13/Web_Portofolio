<template>
  <section id="experience" class="border-b-3 border-raw-ink bg-raw-bg">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 md:py-24">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
        <div>
          <p class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-muted mb-2">
            02 / Work History
          </p>
          <h2
            class="font-display text-raw-ink uppercase leading-[1.05]"
            style="font-size: clamp(1.85rem, 4vw, 3rem)"
          >
            Experience Sequence
          </h2>
        </div>
        <p class="font-mono text-xs uppercase tracking-wider text-raw-muted">
          Ordered newest to oldest ({{ experience.length }} roles)
        </p>
      </div>

      <div v-if="experience.length" class="border-t-5 border-raw-ink divide-y-3 divide-raw-ink">
        <article
          v-for="(item, index) in experience"
          :key="item.id"
          class="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8"
        >
          <div class="md:col-span-4 flex flex-col justify-between gap-3">
            <div class="flex items-baseline gap-4">
              <span class="font-display text-3xl sm:text-4xl text-raw-ink leading-none">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <span
                class="inline-block px-2.5 py-1 border-2 border-raw-ink font-mono text-xs font-bold uppercase tracking-wider text-raw-ink"
              >
                {{ item.date }}
              </span>
            </div>
            <p class="font-sans text-sm sm:text-base font-semibold text-raw-muted leading-snug">
              {{ item.company }}
            </p>
          </div>

          <div class="md:col-span-8">
            <h3 class="font-display text-xl sm:text-2xl text-raw-ink leading-snug mb-3">
              {{ item.title }}
            </h3>
            <p class="text-sm sm:text-base text-raw-muted leading-relaxed mb-4">
              {{ item.description }}
            </p>
            <ul v-if="item.highlights?.length" class="space-y-2 border-t-2 border-raw-ink pt-4">
              <li
                v-for="(highlight, idx) in item.highlights"
                :key="idx"
                class="flex items-start gap-3 text-sm sm:text-base text-raw-ink leading-relaxed"
              >
                <span class="font-mono font-bold shrink-0" aria-hidden="true">/</span>
                <span>{{ highlight }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <div v-else class="border-3 border-raw-ink p-8 text-center">
        <p class="font-mono text-sm text-raw-muted">
          No experience entries recorded yet.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { usePortfolioStore } from '@/stores/portfolio'

const store = usePortfolioStore()

const extractLatestYear = (dateStr = '') => {
  if (/now|present/i.test(dateStr)) return 9999
  const years = dateStr.match(/\d{4}/g)
  return years ? Math.max(...years.map(Number)) : 0
}

const experience = computed(() =>
  store.data.experience.toSorted((a, b) => {
    const yearDiff = extractLatestYear(b.date) - extractLatestYear(a.date)
    return yearDiff !== 0 ? yearDiff : b.id - a.id
  }),
)
</script>
