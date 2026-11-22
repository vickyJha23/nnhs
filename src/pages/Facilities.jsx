import { ShieldCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import FacilityCard from '../components/cards/FacilityCard'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import { activeFacilities, safety } from '../data/facilitiesData'
import { media } from '../data/media'
import { useSeo } from '../hooks/useSeo'

// Editorial rhythm: wide, narrow, narrow, wide… gives a magazine-like grid.
const SPAN = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6']

export default function Facilities() {
  useSeo({
    title: 'Campus & Facilities',
    description: 'Explore the campus and facilities at New National High School, Boisar (W), Palghar — classrooms, library, labs, playground and a safe learning environment.',
    path: '/campus-facilities',
  })
  const items = activeFacilities()

  return (
    <>
      <PageHero
        breadcrumb="Campus & Facilities"
        eyebrow="Campus & Facilities"
        title="A campus built around children"
        intro="Purposeful spaces for learning, reading, discovery and play — all within a safe, well-supervised school."
        image={media.facilities}
      />

      <section className="section" aria-labelledby="fac-title">
        <div className="container-x">
          <SectionHeading id="fac-title" eyebrow="Our Spaces" title="Where learning happens" />
          <ul className="mt-14 grid gap-5 lg:grid-cols-12">
            {items.map((f, i) => (
              <li key={f.key} className={SPAN[i % SPAN.length]}>
                <FacilityCard facility={f} index={i} ratioClass={SPAN[i % SPAN.length].endsWith('7') ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[4/3]'} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-sand" aria-labelledby="safety-title">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading id="safety-title" eyebrow="Safety" title={safety.heading} intro={safety.text} />
          <ul className="grid gap-3 sm:grid-cols-2" data-reveal>
            {safety.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-xl border border-stone bg-white p-5">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-crimson" aria-hidden="true" />
                <span className="text-[0.95rem] text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AdmissionCTA />
    </>
  )
}
