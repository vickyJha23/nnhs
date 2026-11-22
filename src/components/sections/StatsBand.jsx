import SmartImage from '../ui/SmartImage'
import { useCountUp } from '../../hooks/useCountUp'
import { media } from '../../data/media'
import { school, yearsOfService } from '../../data/schoolData'

function Stat({ value, suffix = '', label, delay }) {
  const [ref, n] = useCountUp(value, 1800)
  return (
    <div ref={ref} className="relative px-4 py-8 text-center sm:py-10" data-reveal style={{ '--reveal-delay': `${delay}ms` }}>
      <p className="font-serif text-[2.8rem] leading-none text-white sm:text-[3.6rem]">
        {n}
        <span className="text-bronze-light">{suffix}</span>
      </p>
      <p className="mt-3 text-[0.72rem] font-bold tracking-[0.2em] text-white/70 uppercase">{label}</p>
    </div>
  )
}

/**
 * Facts derived only from verified data (founding year, class range).
 * Add more verified figures in schoolData.stats — they appear here automatically.
 */
export default function StatsBand() {
  const stats = [
    { value: yearsOfService(), suffix: '+', label: 'Years of Education' },
    ...school.stats,
    { value: 13, label: 'Grade Levels · Nursery–X' },
    { value: 100, suffix: '%', label: 'English Medium' },
  ].slice(0, 4)

  return (
    <section className="relative isolate overflow-hidden py-20 md:py-24" aria-label="New National High School in numbers">
      <div className="absolute inset-0 -z-20 md:[clip-path:inset(0)]">
        <div className="absolute inset-0 md:fixed">
          <SmartImage image={media.stats} fill sizes="100vw" />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/85" aria-hidden="true" />
      <div className="container-x">
        <div className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x [&>*:nth-child(-n+2)]:border-b [&>*:nth-child(-n+2)]:border-white/10 lg:[&>*:nth-child(-n+2)]:border-b-0">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
