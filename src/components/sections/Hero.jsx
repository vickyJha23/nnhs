import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../ui/Button'
import TileBar from '../ui/TileBar'
import { useEnquiry } from '../enquiry/enquiry-actions'
import { heroSlides } from '../../data/media'
import { school } from '../../data/schoolData'

const SLIDE_MS = 7000

/**
 * Full-screen hero — clean, formal motion:
 *  • high-res photo slides with a slow cross-fade and gentle zoom
 *  • staggered fade-up of the headline and actions
 *  • progress-bar slide controls, swipe on touch, pause on hover
 */
export default function Hero() {
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(null)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
    const { openEnquiry } = useEnquiry()
  const count = heroSlides.length

  const go = useCallback(
    (i) => {
      setPrev(index)
      setIndex((i + count) % count)
    },
    [count, index],
  )

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => go(index + 1), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, paused, count, go])

  // Preload the next slide so transitions are instant
  useEffect(() => {
    const next = heroSlides[(index + 1) % count].image
    const img = new Image()
    img.srcset = next.srcSet
    img.sizes = '100vw'
    img.src = next.src
  }, [index, count])

  return (
    <section
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-white"
      aria-roledescription="carousel"
      aria-label="New National High School highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      {/* Photo layer (parallax) */}
      <div className="absolute inset-0 -z-30">
        {heroSlides.map((s, i) => {
          const state = i === index ? 'hero-fade-in' : i === prev ? 'hero-fade-out' : 'hidden'
          return (
            <div key={s.image.src} className={`absolute inset-0 ${state}`} aria-hidden={i !== index}>
              <img
                src={s.image.src}
                srcSet={s.image.srcSet}
                sizes="100vw"
                alt={i === index ? s.image.alt : ''}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`h-full w-full object-cover ${i === index ? 'hero-kenburns' : ''}`}
              />
            </div>
          )
        })}
      </div>

      {/* Cinematic grading: navy wash, vignette, bottom fade, light beam */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-ink/95 via-ink/60 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_40%,transparent_50%,rgb(6_18_36/0.45)_100%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />

      {/* Copy (counter-parallax) */}
      <div className="container-x relative w-full pt-36 pb-36">
        <div>
          <div className="max-w-3xl">
            <div className="hero-fade flex flex-wrap items-center gap-4">
              <TileBar />
              {school.admissionsOpen && (
                <span className="rounded-full border border-bronze-light/50 bg-ink/40 px-3.5 py-1 text-[0.7rem] font-bold tracking-[0.2em] text-bronze-light uppercase backdrop-blur">
                  Admissions Open · {school.academicYear}
                </span>
              )}
            </div>
            <h1 className="mt-6 text-[2.7rem] leading-[1.04] font-semibold text-white [text-shadow:0_4px_30px_rgb(0_0_0/0.35)] sm:text-[3.8rem] lg:text-[4.8rem]">
              <span className="sr-only">New National High School — </span>
              <span className="hero-fade block [animation-delay:150ms]">Shaping Young Minds for a</span>
              <span className="hero-fade block font-medium text-bronze-light italic [animation-delay:350ms]">Better Tomorrow</span>
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/85 [animation-delay:700ms] md:text-[1.2rem]">
              An English-medium school in Boisar (W) where knowledge, character, creativity and confidence grow together — since {school.established}.
            </p>
            <div className="hero-fade mt-9 flex flex-col gap-3 [animation-delay:850ms] sm:flex-row sm:gap-4">
              <Button onClick={openEnquiry} size="lg" iconRight={ArrowRight} className="btn-shine">
                Admission Enquiry
              </Button>
              <Button to="/about" size="lg" variant="outline-light">
                Explore Our School
              </Button>
            </div>
          </div>

        </div>
      </div>

      {/* Slider controls */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink/40 backdrop-blur-sm">
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <ol className="flex flex-1 gap-3 sm:gap-5" aria-label="Choose slide">
            {heroSlides.map((s, i) => (
              <li key={s.caption} className="flex-1 sm:max-w-44">
                <button type="button" onClick={() => go(i)} className="group w-full py-4 text-left md:py-2" aria-label={`Slide ${i + 1}: ${s.caption}`} aria-current={i === index}>
                  <span className="block h-0.5 overflow-hidden rounded-full bg-white/20">
                    {i === index && (
                      <span key={`${index}-${paused}`} className="animate-bar-fill block h-full bg-bronze-light" style={{ '--dur': `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
                    )}
                    {i < index && <span className="block h-full bg-white/50" />}
                  </span>
                  <span className={`mt-2.5 hidden text-[0.7rem] font-semibold tracking-wide whitespace-nowrap transition-colors md:block ${i === index ? 'text-white' : 'text-white/45 group-hover:text-white/80'}`}>
                    0{i + 1} · {s.caption}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
