<template>
  <canvas ref="canvas" class="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref(null)
let animationId = null
let cleanup = null

onMounted(() => {
  const el = canvas.value
  if (!el) return
  const ctx = el.getContext('2d')
  if (!ctx) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let width = window.innerWidth
  let height = window.innerHeight
  let nodes = []
  const mouse = { x: -9999, y: -9999 }

  const initNodes = () => {
    const count = Math.min(Math.max(Math.floor((width * height) / 26000), 28), 64)
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 0.8,
    }))
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = window.innerWidth
    height = window.innerHeight
    el.width = Math.floor(width * dpr)
    el.height = Math.floor(height * dpr)
    el.style.width = `${width}px`
    el.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    initNodes()
    if (prefersReducedMotion) drawFrame(false)
  }

  const drawFrame = (step = true) => {
    ctx.clearRect(0, 0, width, height)

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i]

      if (step) {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1

        const dx = mouse.x - node.x
        const dy = mouse.y - node.y
        const dist = Math.hypot(dx, dy)
        if (dist > 0 && dist < 140) {
          const force = (1 - dist / 140) * 1.1
          node.x -= (dx / dist) * force
          node.y -= (dy / dist) * force
        }
      }

      ctx.fillStyle = 'rgba(212, 196, 168, 0.22)'
      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
      ctx.fill()

      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j]
        const dx = other.x - node.x
        const dy = other.y - node.y
        const dist = Math.hypot(dx, dy)

        if (dist < 145) {
          ctx.strokeStyle = `rgba(229, 160, 13, ${0.08 * (1 - dist / 145)})`
          ctx.lineWidth = 0.85
          ctx.beginPath()
          ctx.moveTo(node.x, node.y)
          ctx.lineTo(other.x, other.y)
          ctx.stroke()
        }
      }
    }
  }

  const animate = () => {
    drawFrame(true)
    animationId = requestAnimationFrame(animate)
  }

  const start = () => {
    if (!prefersReducedMotion && !animationId && !document.hidden) {
      animationId = requestAnimationFrame(animate)
    }
  }

  const stop = () => {
    if (animationId) {
      cancelAnimationFrame(animationId)
      animationId = null
    }
  }

  const handleMouseMove = (e) => {
    mouse.x = e.clientX
    mouse.y = e.clientY
  }

  const handleMouseLeave = () => {
    mouse.x = -9999
    mouse.y = -9999
  }

  const handleVisibility = () => {
    if (document.hidden) stop()
    else start()
  }

  resize()
  if (prefersReducedMotion) {
    drawFrame(false)
  } else {
    start()
  }

  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('mouseleave', handleMouseLeave, { passive: true })
  document.addEventListener('visibilitychange', handleVisibility)

  cleanup = () => {
    stop()
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('mouseleave', handleMouseLeave)
    document.removeEventListener('visibilitychange', handleVisibility)
  }
})

onUnmounted(() => {
  cleanup?.()
})
</script>
