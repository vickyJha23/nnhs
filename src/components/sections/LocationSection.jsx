import { useEffect, useRef, useState } from 'react'
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { fullAddress, school } from '../../data/schoolData'
import { directionsHref, mailHref, mapEmbedSrc, telHref } from '../../utils/content'
import { whatsappLink } from '../../utils/whatsapp'

/** Google Map that only loads when requested or scrolled near — saves ~500 KB on first load. */
export function MapEmbed({ className = '' }) {
  const [load, setLoad] = useState(false)
  const ref = useRef(null)
  // Load the live Google Map automatically once it is about to scroll into view
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl border border-stone bg-sand shadow-[0_30px_60px_-40px_rgb(11_31_58/0.5)] ${className}`}>
      {load ? (
        <iframe
          title={`Map showing ${school.name}, ${school.address.city}`}
          src={mapEmbedSrc()}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoad(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-center"
          style={{
            backgroundImage:
              'linear-gradient(rgb(133 84 23 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(133 84 23 / 0.06) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        >
          <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-crimson text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-crimson/30" aria-hidden="true" />
            <MapPin size={28} aria-hidden="true" />
          </span>
          <span className="font-serif text-[1.2rem] text-ink">{school.name}</span>
          <span className="text-[0.78rem] font-bold tracking-[0.15em] text-bronze-deep uppercase">Loading map…</span>
        </button>
      )}
    </div>
  )
}

export default function LocationSection() {
  const tel = telHref()
  const mail = mailHref()
  const wa = whatsappLink()
  const row = 'flex gap-4 border-b border-stone py-5 last:border-0'

  return (
    <section className="section" aria-labelledby="visit-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading id="visit-title" eyebrow="Visit Us" title="Find us in Boisar (W)" intro="We’re always happy to welcome families. Call ahead and we’ll arrange a time to show you around." />
          <ul className="mt-8" data-reveal>
            <li className={row}>
              <MapPin className="mt-0.5 shrink-0 text-crimson" size={20} aria-hidden="true" />
              <div>
                <p className="text-[0.72rem] font-bold tracking-[0.18em] text-muted uppercase">Address</p>
                <address className="mt-1 text-[1rem] text-ink not-italic">
                  {school.name}
                  <br />
                  {fullAddress()}
                </address>
              </div>
            </li>
            <li className={row}>
              <Phone className="mt-0.5 shrink-0 text-crimson" size={20} aria-hidden="true" />
              <div>
                <p className="text-[0.72rem] font-bold tracking-[0.18em] text-muted uppercase">Phone</p>
                {tel ? (
                  <a href={tel} className="mt-1 block text-[1rem] text-ink hover:text-crimson">
                    {school.contact.phoneDisplay}
                  </a>
                ) : (
                  <p className="mt-1 text-ink">{school.contact.phoneDisplay}</p>
                )}
              </div>
            </li>
            <li className={row}>
              <Mail className="mt-0.5 shrink-0 text-crimson" size={20} aria-hidden="true" />
              <div>
                <p className="text-[0.72rem] font-bold tracking-[0.18em] text-muted uppercase">Email</p>
                {mail ? (
                  <a href={mail} className="mt-1 block text-[1rem] break-all text-ink hover:text-crimson">
                    {school.contact.email}
                  </a>
                ) : (
                  <p className="mt-1 text-ink">{school.contact.email}</p>
                )}
              </div>
            </li>
            <li className={row}>
              <Clock className="mt-0.5 shrink-0 text-crimson" size={20} aria-hidden="true" />
              <div>
                <p className="text-[0.72rem] font-bold tracking-[0.18em] text-muted uppercase">Office Hours</p>
                <ul className="mt-1 space-y-0.5 text-[0.95rem] text-ink">
                  {school.contact.officeHours.map((h) => (
                    <li key={h.days}>
                      <span className="text-muted">{h.days}:</span> {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal>
            <Button href={directionsHref()} icon={Navigation}>
              Get Directions
            </Button>
            {tel && (
              <Button href={tel} variant="outline" icon={Phone}>
                Call
              </Button>
            )}
            {wa && (
              <Button href={wa} variant="whatsapp" icon={WhatsAppIcon}>
                WhatsApp
              </Button>
            )}
          </div>
        </div>
        <div data-reveal="image">
          <MapEmbed className="h-[360px] sm:h-[440px] lg:h-full lg:min-h-[560px]" />
        </div>
      </div>
    </section>
  )
}
