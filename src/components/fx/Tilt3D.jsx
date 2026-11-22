import { useRef } from 'react'

const canTilt = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * 3D tilt-on-hover wrapper with a moving light glare.
 * Desktop pointer only — touch devices and reduced-motion users get a static card.
 */
export default function Tilt3D({ children, max = 8, scale = 1.02, glare = true, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const frame = useRef(0)

  const onMove = (e) => {
    if (!canTilt()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max * 2}deg) rotateY(${(px - 0.5) * max * 2}deg) scale(${scale})`
      el.style.setProperty('--gx', `${px * 100}%`)
      el.style.setProperty('--gy', `${py * 100}%`)
      el.style.setProperty('--go', '1')
    })
  }
  const onLeave = () => {
    const el = ref.current
    cancelAnimationFrame(frame.current)
    el.style.transform = ''
    el.style.setProperty('--go', '0')
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative transition-transform duration-500 ease-out-soft will-change-transform [transform-style:preserve-3d] ${className}`}
      {...rest}
    >
      {children}
      {glare && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: 'var(--go, 0)',
            background: 'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgb(255 255 255 / 0.28), transparent 55%)',
            mixBlendMode: 'soft-light',
          }}
        />
      )}
    </Tag>
  )
}
