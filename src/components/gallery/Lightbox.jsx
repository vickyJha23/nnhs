import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import SmartImage from '../ui/SmartImage'

/** Accessible lightbox: Esc closes, ←/→ navigate, swipe on touch, focus is trapped. */
export default function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const touchX = useRef(null)
  const item = items[index]

  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange])
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange])

  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      prevFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll('button')
        if (!nodes?.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  if (!item) return null
  const ratio = `${item.w}/${item.h}`
  const ctrl =
    'inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25'

  // Portal to <body> so the fixed overlay always covers the real viewport.
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.alt}`}
      className="animate-fade-in fixed inset-0 z-[80] flex flex-col bg-ink/95"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 text-white/70 sm:px-6">
        <p className="text-[0.8rem] font-semibold tracking-[0.15em] uppercase">
          {item.category} · {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className={ctrl} aria-label="Close gallery">
          <X size={22} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <figure className="flex max-h-full w-full flex-col items-center">
          <div
            className="relative overflow-hidden rounded-lg"
            style={{ aspectRatio: ratio, width: `min(100%, calc((100svh - 10rem) * ${item.w / item.h}))` }}
          >
            <SmartImage image={{ ...item, label: item.label }} fill tone="dark" imgClassName="object-contain!" />
          </div>
          <figcaption className="mt-3 text-center text-[0.9rem] text-white/75">{item.alt}</figcaption>
        </figure>

        {items.length > 1 && (
          <>
            <button type="button" onClick={prev} className={`${ctrl} absolute top-1/2 left-2 -translate-y-1/2 sm:left-6`} aria-label="Previous photo">
              <ChevronLeft size={24} />
            </button>
            <button type="button" onClick={next} className={`${ctrl} absolute top-1/2 right-2 -translate-y-1/2 sm:right-6`} aria-label="Next photo">
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
