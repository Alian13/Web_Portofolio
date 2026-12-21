<template>
  <section id="certifications" class="border-b-3 border-raw-ink bg-raw-bg">
    <div class="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 md:py-20">
      <div class="mb-8 md:mb-12">
        <p class="font-mono text-xs font-bold uppercase tracking-[0.14em] text-raw-muted mb-2">
          04 / Credentials
        </p>
        <h2
          class="font-display text-raw-ink uppercase leading-[1.05]"
          style="font-size: clamp(1.85rem, 4vw, 3rem)"
        >
          Certifications &amp; Courses
        </h2>
      </div>

      <ul v-if="certifications.length" class="border-t-5 border-b-3 border-raw-ink divide-y-3 divide-raw-ink">
        <li
          v-for="cert in certifications"
          :key="cert.id"
          class="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center"
        >
          <span class="md:col-span-1 font-mono text-sm font-bold text-raw-ink">
            {{ cert.date }}
          </span>
          <div class="md:col-span-6">
            <h3 class="font-sans text-base sm:text-lg font-bold text-raw-ink leading-snug">
              {{ cert.title }}
            </h3>
          </div>
          <p class="md:col-span-3 font-mono text-xs sm:text-sm text-raw-muted">
            {{ cert.issuer }}
          </p>
          <div class="md:col-span-2 md:text-right">
            <button
              v-if="cert.previewUrl"
              type="button"
              class="inline-flex items-center justify-center min-h-[44px] px-4 py-2 border-3 border-raw-ink bg-raw-bg text-raw-ink font-mono text-xs font-bold uppercase tracking-wider hover:bg-raw-ink hover:text-raw-bg transition-colors duration-100"
              @click="openCertificate(cert)"
            >
              View Certificate
            </button>
            <a
              v-else-if="cert.safeUrl"
              :href="cert.safeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-hyperlink inline-flex items-center min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider"
            >
              Open Certificate
            </a>
          </div>
        </li>
      </ul>

      <div v-else class="border-3 border-raw-ink p-8 text-center">
        <p class="font-mono text-sm text-raw-muted">
          No certifications listed yet.
        </p>
      </div>
    </div>

    <dialog
      ref="dialogRef"
      closedby="any"
      aria-labelledby="cert-dialog-title"
      class="raw-dialog !max-w-4xl"
      @close="handleNativeClose"
    >
      <div v-if="selectedCert">
        <div
          class="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b-3 border-raw-ink bg-raw-bg sticky top-0 z-10"
        >
          <div class="min-w-0">
            <p class="font-mono text-xs font-bold uppercase tracking-wider text-raw-muted">
              {{ selectedCert.issuer }} / {{ selectedCert.date }}
            </p>
            <h1
              id="cert-dialog-title"
              class="font-display text-lg sm:text-xl text-raw-ink leading-snug"
            >
              {{ selectedCert.title }}
            </h1>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <a
              :href="selectedCert.safeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="raw-btn-secondary !min-h-[44px] !py-2 !px-4 !text-xs"
            >
              Open in Drive
            </a>
            <button
              ref="closeBtnRef"
              type="button"
              autofocus
              class="min-h-[44px] px-4 border-3 border-raw-ink bg-raw-ink text-raw-bg font-mono text-xs font-bold uppercase tracking-wider hover:bg-raw-bg hover:text-raw-ink transition-colors duration-100"
              @click="closeDialog"
            >
              Close [ESC]
            </button>
          </div>
        </div>

        <div class="bg-raw-sunken relative">
          <div
            v-if="isFrameLoading && !selectedCert.isImage"
            role="status"
            aria-live="polite"
            class="px-6 py-4 border-b-2 border-raw-ink bg-raw-bg font-mono text-xs uppercase text-raw-muted"
          >
            Loading certificate preview from Google Drive...
          </div>

          <img
            v-if="selectedCert.isImage"
            :src="selectedCert.previewUrl"
            :alt="`Certificate: ${selectedCert.title}`"
            width="960"
            height="680"
            class="w-full h-auto max-h-[75dvh] object-contain block mx-auto"
          />
          <iframe
            v-else
            :src="selectedCert.previewUrl"
            :title="`Certificate preview for ${selectedCert.title}`"
            width="960"
            height="640"
            class="w-full h-[68dvh] min-h-[420px] border-0 block bg-raw-bg"
            allow="autoplay"
            @load="isFrameLoading = false"
          />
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
const selectedCert = ref(null)
const isFrameLoading = ref(false)

const toSafeHttpUrl = (raw) => {
  if (!raw || typeof raw !== 'string') return ''
  try {
    const parsed = new URL(raw.trim())
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : ''
  } catch {
    return ''
  }
}

// Convert Google Drive share links into embeddable /preview URLs.
const getDriveFileId = (url) => {
  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileMatch) return fileMatch[1]
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('drive.google.com')) {
      return parsed.searchParams.get('id') || ''
    }
  } catch {
    return ''
  }
  return ''
}

const isDirectImageUrl = (url) => /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(url)

const certifications = computed(() =>
  store.data.certifications
    .toSorted((a, b) => Number(b.date) - Number(a.date))
    .map((cert) => {
      const safeUrl = toSafeHttpUrl(cert.credentialUrl)
      const driveId = safeUrl ? getDriveFileId(safeUrl) : ''
      const isImage = safeUrl ? isDirectImageUrl(safeUrl) : false
      const previewUrl = driveId
        ? `https://drive.google.com/file/d/${driveId}/preview`
        : isImage
          ? safeUrl
          : ''

      return {
        ...cert,
        safeUrl,
        previewUrl,
        isImage,
      }
    }),
)

const openCertificate = async (cert) => {
  selectedCert.value = cert
  isFrameLoading.value = !cert.isImage
  await nextTick()
  const dialog = dialogRef.value
  if (!dialog || dialog.open) return
  dialog.showModal()
  closeBtnRef.value?.focus()
}

const closeDialog = () => {
  dialogRef.value?.close()
}

const handleNativeClose = () => {
  if (dialogRef.value) dialogRef.value.returnValue = ''
  selectedCert.value = null
  isFrameLoading.value = false
}

let cleanupLightDismiss = null

onMounted(() => {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

  let pressedOutside = false
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }
  const onDown = (e) => {
    pressedOutside = isOutside(e)
  }
  const onUp = (e) => {
    if (pressedOutside && isOutside(e)) dialog.close()
    pressedOutside = false
  }
  dialog.addEventListener('pointerdown', onDown)
  dialog.addEventListener('pointerup', onUp)
  cleanupLightDismiss = () => {
    dialog.removeEventListener('pointerdown', onDown)
    dialog.removeEventListener('pointerup', onUp)
  }
})

onUnmounted(() => {
  cleanupLightDismiss?.()
})
</script>
