<template>
  <section id="contact" class="bg-raw-bg">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 md:py-24">
      <div class="border-5 border-raw-ink p-6 sm:p-10 md:p-12 bg-raw-bg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7">
            <p class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-muted mb-2">
              05 / Direct Contact
            </p>
            <h2
              class="font-display text-raw-ink uppercase leading-[1.02] mb-4"
              style="font-size: clamp(2rem, 4.5vw, 3.25rem)"
            >
              Start a Conversation
            </h2>
            <p class="text-base text-raw-muted leading-relaxed max-w-xl">
              Available for web development projects, network engineering collaborations, and
              internship roles. Email is the fastest way to reach me.
            </p>
          </div>

          <div class="lg:col-span-5 flex flex-col gap-3">
            <a :href="`mailto:${email}`" class="raw-btn-primary w-full">
              Send Email
            </a>

            <button
              type="button"
              class="raw-btn-secondary w-full"
              @click="copyEmail"
            >
              {{ copied ? 'Copied: ' + email : 'Copy ' + email }}
            </button>

            <p
              role="status"
              aria-live="polite"
              class="font-mono text-xs min-h-[1.25rem]"
              :class="copied ? 'text-raw-success font-bold' : 'text-raw-muted'"
            >
              {{ copyFeedback }}
            </p>
          </div>
        </div>

        <div
          class="mt-8 pt-6 border-t-3 border-raw-ink flex flex-wrap items-center justify-between gap-4 font-mono text-sm"
        >
          <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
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
              v-if="store.data.social.github"
              :href="store.data.social.github"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-hyperlink inline-flex items-center min-h-[44px]"
            >
              GitHub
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
            <a
              v-if="store.data.personal.cvUrl"
              :href="store.data.personal.cvUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-hyperlink inline-flex items-center min-h-[44px]"
            >
              Download CV (PDF)
            </a>
          </div>
          <span class="text-xs uppercase text-raw-muted">
            {{ store.data.personal.location }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { usePortfolioStore } from '@/stores/portfolio'

const store = usePortfolioStore()
const email = computed(() => store.data.personal.email)
const copied = ref(false)
const copyFeedback = ref('')
let copyTimer = null

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(email.value)
    copied.value = true
    copyFeedback.value = 'Email address copied to clipboard.'
    if (copyTimer) window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      copied.value = false
      copyFeedback.value = ''
    }, 2500)
  } catch {
    copyFeedback.value = 'Clipboard blocked by browser. Use the Send Email button instead.'
  }
}

onUnmounted(() => {
  if (copyTimer) window.clearTimeout(copyTimer)
})
</script>
