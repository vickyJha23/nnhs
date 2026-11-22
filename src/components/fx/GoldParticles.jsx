import { useEffect, useRef } from 'react'

/**
 * Lightweight canvas "gold dust" — slow rising sparks with soft glow.
 * Pauses when off-screen or the tab is hidden; disabled for reduced motion.
 */
export default function GoldParticles({ density = 0.00006, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    let running = true
    let parts = []
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(90, Math.round(w * h * density))
      parts = Array.from({ length: n }, () => spawn(true))
    }
    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 1.8 + 0.4,
      vy: Math.random() * 0.35 + 0.12,
      vx: (Math.random() - 0.5) * 0.15,
      a: Math.random() * 0.6 + 0.2,
      t: Math.random() * Math.PI * 2,
    })
    const tick = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.t += 0.02
        p.y -= p.vy
        p.x += p.vx + Math.sin(p.t) * 0.15
        if (p.y < -10) Object.assign(p, spawn(false))
        const alpha = p.a * (0.6 + Math.sin(p.t * 2) * 0.4)
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        g.addColorStop(0, `rgba(240, 205, 120, ${alpha})`)
        g.addColorStop(1, 'rgba(240, 205, 120, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    tick()
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting && !document.hidden
      cancelAnimationFrame(raf)
      if (running) tick()
    })
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />
}
