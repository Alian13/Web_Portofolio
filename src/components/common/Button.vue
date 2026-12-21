<template>
  <button
    :type="type"
    :class="[
      'inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-bg focus-visible:ring-cyber-primary',
      'active:scale-[0.98] touch-manipulation select-none cursor-pointer',
      variantClasses,
    ]"
  >
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'AppButton' })

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  type: {
    type: String,
    default: 'button',
  },
})

const variantClasses = computed(() => {
  const variants = {
    primary:
      'bg-cyber-primary text-zinc-950 font-semibold hover:bg-[#F2B42D] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'bg-cyber-elevated text-cyber-text border border-white/10 hover:border-cyber-primary/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed',
    outline:
      'border border-white/15 bg-transparent text-cyber-text hover:border-cyber-primary/60 hover:text-cyber-primary hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed',
  }
  return variants[props.variant] || variants.primary
})
</script>
