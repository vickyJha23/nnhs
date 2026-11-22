import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { YouTubeIcon } from '../ui/BrandIcons'
import { reels } from '../../data/reelsData'
import { school } from '../../data/schoolData'

function Player({ reel, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])
  // Rendered straight into <body> so no animated/transformed ancestor can shift
  // this fixed-position player off-screen (which caused "sound but no video").
  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={reel.title}>
      <div className="animate-fade-in absolute inset-0 bg-ink/90 backdrop-blur" onClick={onClose} aria-hidden="true" />
      <div className="animate-fade-in relative aspect-[9/16] h-[min(86svh,760px)] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl bg-black shadow-2xl">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${reel.id}?autoplay=1&rel=0&playsinline=1`}
          title={reel.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
      <button ref={ref} type="button" onClick={onClose} aria-label="Close video" className="absolute top-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:rotate-90 hover:bg-white hover:text-ink">
        <X size={22} />
      </button>
    </div>,
    document.body,
  )
}

/** 3D coverflow-style strip of the school's real YouTube shorts. */
export default function VideoReels() {
  const [active, setActive] = useState(null)
  const scroller = useRef(null)

  // Coverflow: rotate cards based on distance from the scroller centre
  useEffect(() => {
    const el = scroller.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2
      el.querySelectorAll('[data-card]').forEach((c) => {
        const r = c.getBoundingClientRect()
        const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / (el.clientWidth / 2)))
        c.style.transform = `perspective(1000px) rotateY(${d * -18}deg) scale(${1 - Math.abs(d) * 0.08})`
        c.style.opacity = String(1 - Math.abs(d) * 0.25)
      })
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * 300, behavior: 'smooth' })

  return (
    <section className="bg-grain section relative overflow-hidden bg-crest-pattern text-white" aria-labelledby="reels-title">
      <div className="container-x relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="reels-title" light eyebrow="Life at NNHS · On Video" title="Watch our school come alive" intro="Real moments from our classrooms, stage and playground — straight from the school’s YouTube channel." />
        <div className="flex items-center gap-3" data-reveal>
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll videos left" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll videos right" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink">
            <ChevronRight size={20} />
          </button>
          <a href={school.social.youtube} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex h-12 items-center gap-2 rounded-full bg-[#ff0033] px-5 text-[0.78rem] font-bold tracking-[0.08em] uppercase transition-transform hover:-translate-y-0.5">
            <YouTubeIcon size={18} /> Subscribe
          </a>
        </div>
      </div>

      <div ref={scroller} className="no-scrollbar relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,calc((100vw-1240px)/2+2rem))] pb-6">
        {reels.map((r) => (
          <button
            key={r.id}
            type="button"
            data-card
            onClick={() => setActive(r)}
            className="group relative aspect-[9/16] w-[200px] shrink-0 snap-center overflow-hidden rounded-2xl bg-ink-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] transition-[transform,opacity] duration-300 sm:w-[240px]"
            aria-label={`Play video: ${r.title}`}
          >
            <img src={r.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" aria-hidden="true" />
            <span className="pulse-ring absolute top-1/2 left-1/2 isolate inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-crimson opacity-90 transition-transform duration-300 group-hover:scale-110 before:!bg-white/50">
              <Play size={22} fill="currentColor" className="ml-0.5" aria-hidden="true" />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4 text-left">
              <span className="block text-[0.62rem] font-bold tracking-[0.2em] text-bronze-light uppercase">NNHS Reel</span>
              <span className="mt-1 block font-serif text-[1.05rem] leading-tight">{r.title}</span>
            </span>
          </button>
        ))}
      </div>
      {active && <Player reel={active} onClose={() => setActive(null)} />}
    </section>
  )
}
