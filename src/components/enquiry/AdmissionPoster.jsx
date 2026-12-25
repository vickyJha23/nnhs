import { useEffect, useRef } from 'react'
import { ArrowRight, Check, Download, Mail, MapPin, Phone, X } from 'lucide-react'
import { Crest } from '../ui/Logo'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { school } from '../../data/schoolData'
import { telHref } from '../../utils/content'
import { whatsappLink } from '../../utils/whatsapp'

/** Highlights — every point is backed by verified school information. */
const HIGHLIGHTS = [
  'Professionally qualified teachers',
  'Smart digital classroom',
  'Science exhibitions & projects',
  'Sports & cultural events',
  'Safe, caring & disciplined campus',
  'Wheelchair-accessible facilities',
]

/**
 * The poster artwork itself. Sized with container-query units (cqw) so it scales
 * exactly like a printed image on every screen — and renders identically when
 * exported as a PNG for WhatsApp / Instagram sharing.
 */
export function PosterArt() {
  return (
    <div data-poster className="relative flex aspect-[5/7] w-full flex-col overflow-hidden bg-white text-ink [container-type:inline-size]">
      {/* Header */}
      <header className="flex items-center gap-[3.2cqw] px-[5cqw] pt-[4.2cqw] pb-[3.2cqw]">
        <Crest width={64} className="h-auto w-[12cqw] shrink-0" />
        <div className="min-w-0 leading-none">
          <p className="font-serif text-[5.6cqw] font-semibold tracking-[-0.01em] text-ink">New National High School</p>
          <p className="mt-[1.3cqw] text-[2.05cqw] font-bold tracking-[0.22em] text-bronze-deep uppercase">Boisar (W) · Palghar · Estd. {school.established}</p>
          <p className="font-devanagari mt-[1cqw] text-[2.2cqw] text-muted">{school.marathiName}</p>
        </div>
      </header>

      {/* Crest-colour rule */}
      <div className="flex h-[0.9cqw]" aria-hidden="true">
        <span className="flex-1 bg-crimson" />
        <span className="flex-1 bg-sun" />
        <span className="flex-1 bg-saffron" />
        <span className="flex-1 bg-ink" />
      </div>

      {/* Photo + headline */}
      <div className="relative min-h-0 flex-1">
        <img src="/images/school/vegetable-day.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        <div className="absolute inset-x-0 bottom-0 bg-ink px-[5cqw] pt-[6cqw] pb-[3.6cqw] [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]">
          <p className="text-[2.1cqw] font-bold tracking-[0.3em] text-bronze-light uppercase">Academic Year {school.academicYear}</p>
          <p className="mt-[1.2cqw] flex items-baseline gap-[2.4cqw] leading-none">
            <span className="text-[9.4cqw] font-extrabold tracking-[-0.01em] text-white uppercase">Admissions</span>
            <span className="text-[9.4cqw] font-extrabold tracking-[-0.01em] text-bronze-light uppercase">Open</span>
          </p>
        </div>
      </div>

      {/* Key facts */}
      <dl className="grid grid-cols-3 border-b border-stone">
        {[
          ['Classes', 'Nursery – Std. X'],
          ['Medium', 'English'],
          ['Board', 'State Board (SSC)'],
        ].map(([k, v], i) => (
          <div key={k} className={`px-[3.2cqw] py-[2.7cqw] ${i ? 'border-l border-stone' : ''}`}>
            <dt className="text-[1.9cqw] font-bold tracking-[0.2em] text-bronze-deep uppercase">{k}</dt>
            <dd className="mt-[0.9cqw] text-[2.9cqw] leading-tight font-bold text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Highlights */}
      <ul className="grid grid-cols-2 gap-x-[4cqw] gap-y-[1.7cqw] px-[5cqw] py-[3.4cqw]">
        {HIGHLIGHTS.map((h) => (
          <li key={h} className="flex items-start gap-[1.6cqw] text-[2.55cqw] leading-snug text-body">
            <span className="mt-[0.3cqw] inline-flex h-[3cqw] w-[3cqw] shrink-0 items-center justify-center rounded-full bg-bronze text-white">
              <Check className="h-[2cqw] w-[2cqw]" strokeWidth={3} aria-hidden="true" />
            </span>
            {h}
          </li>
        ))}
      </ul>

      {/* Contact footer */}
      <footer className="bg-ink px-[5cqw] py-[3.2cqw] text-white">
        <div className="flex items-end justify-between gap-[3cqw]">
          <div className="min-w-0">
            <p className="text-[1.9cqw] font-bold tracking-[0.22em] text-bronze-light uppercase">Enquire today</p>
            <p className="mt-[0.8cqw] flex items-center gap-[1.6cqw] text-[4.6cqw] leading-none font-extrabold tracking-[0.01em]">
              <Phone className="h-[3.6cqw] w-[3.6cqw] text-bronze-light" aria-hidden="true" /> {school.contact.phoneDisplay}
            </p>
          </div>
          <p className="shrink-0 border-l border-white/20 pl-[3cqw] text-right text-[1.95cqw] leading-snug text-white/75">
            Visit the school office
            <br />
            for admission forms
          </p>
        </div>
        <div className="mt-[2.2cqw] flex flex-wrap gap-x-[3.4cqw] gap-y-[0.8cqw] border-t border-white/15 pt-[2cqw] text-[1.95cqw] text-white/75">
          <span className="flex items-center gap-[1cqw]">
            <MapPin className="h-[2.2cqw] w-[2.2cqw] text-bronze-light" aria-hidden="true" /> Ramchandra Nagar, Ranishigaon Road, Boisar (W) {school.address.pin}
          </span>
          <span className="flex items-center gap-[1cqw]">
            <Mail className="h-[2.2cqw] w-[2.2cqw] text-bronze-light" aria-hidden="true" /> {school.contact.email}
          </span>
        </div>
      </footer>
    </div>
  )
}

/** "Admissions Open" pop-up: the poster artwork with clear actions beneath it. */
export default function AdmissionPoster({ onClose, onEnquire }) {
  const ref = useRef(null)
  const tel = telHref()
  const wa = whatsappLink(`Hello, I would like admission details for ${school.academicYear} at ${school.name}.`)

  useEffect(() => {
    const prevFocus = document.activeElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector('[data-autofocus]')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const nodes = ref.current?.querySelectorAll('a[href], button')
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
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [onClose])

  const btn = 'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.8rem] font-bold tracking-[0.04em] uppercase transition-colors'

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6">
      <div className="animate-fade-in absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={`Admissions open ${school.academicYear}`} className="animate-modal-in relative flex max-h-full flex-col items-center">
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="absolute -top-1 -right-1 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-colors hover:bg-sand sm:-top-4 sm:-right-4"
          aria-label="Close admissions announcement"
        >
          <X size={20} />
        </button>

        {/* Poster scales to fit both width and height of the screen */}
        <div className="w-[min(92vw,calc((100svh-9.5rem)*0.714),500px)] overflow-hidden rounded-md shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]">
          <h2 id="poster-title" className="sr-only">
            Admissions open {school.academicYear} — New National High School
          </h2>
          <PosterArt />
        </div>

        {/* Actions (outside the artwork) */}
        <div className="mt-3 grid w-[min(92vw,calc((100svh-9.5rem)*0.714),500px)] grid-cols-2 gap-2 sm:flex sm:justify-center">
          <button type="button" onClick={onEnquire} className={`${btn} col-span-2 bg-crimson text-white hover:bg-crimson-deep sm:flex-1`}>
            Enquire Now <ArrowRight size={16} aria-hidden="true" />
          </button>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#1f8f4e] text-white hover:bg-[#187a42]`}>
              <WhatsAppIcon size={17} /> WhatsApp
            </a>
          )}
          {tel && (
            <a href={tel} className={`${btn} bg-white text-ink hover:bg-sand`}>
              <Phone size={16} aria-hidden="true" /> Call
            </a>
          )}
          <a href="/admissions-open-2027-28.png" download className={`${btn} col-span-2 border border-white/30 text-white hover:bg-white/10 sm:col-span-1`} aria-label="Download poster image">
            <Download size={16} aria-hidden="true" /> <span className="sm:hidden">Download poster</span>
          </a>
        </div>
      </div>
    </div>
  )
}
