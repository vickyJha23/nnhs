import { useEffect, useRef } from 'react'

const COLORS = ['#a51f2b', '#f5dc1f', '#f0901f', '#ffffff', '#e6c36f', '#0b1f3a']

/** One-shot confetti burst (canvas) — used when the admissions poster opens. */
export default function Confetti({ pieces = 140 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = (canvas.width = canvas.clientWidth * dpr)
    const h = (canvas.height = canvas.clientHeight * dpr)
    const parts = Array.from({ length: pieces }, (_, i) => {
      const fromLeft = i % 2 === 0
      return {
        x: fromLeft ? 0 : w,
        y: h * 0.65,
        vx: (fromLeft ? 1 : -1) * (Math.random() * 14 + 6) * dpr,
        vy: -(Math.random() * 18 + 10) * dpr,
        s: (Math.random() * 6 + 4) * dpr,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: COLORS[i % COLORS.length],
      }
    })
    let raf = 0
    let frames = 0
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.vy += 0.45 * dpr
        p.vx *= 0.985
        p.x += p.vx
        p.y += p.vy
        p.r += p.vr
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.fillStyle = p.c
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
        ctx.restore()
      }
      if (++frames < 220) raf = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, w, h)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [pieces])
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 z-30 h-full w-full" aria-hidden="true" />
}
