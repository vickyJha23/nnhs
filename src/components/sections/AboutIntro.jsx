import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import SmartImage from '../ui/SmartImage'
import { aboutIntro } from '../../data/homeData'
import { media } from '../../data/media'
import { school, yearsOfService } from '../../data/schoolData'
import { useCountUp } from '../../hooks/useCountUp'

function YearsBadge() {
  const [ref, value] = useCountUp(yearsOfService())
  return (
    <div
      ref={ref}
      className="absolute -bottom-8 left-4 rounded-2xl bg-ink px-6 py-5 text-white shadow-2xl sm:-left-6 sm:px-7 sm:py-6"
      data-reveal
      style={{ '--reveal-delay': '250ms' }}
    >
      <p className="font-serif text-[2.6rem] leading-none text-bronze-light sm:text-[3.2rem]">
        {value}
        <span className="text-[1.6rem]">+</span>
      </p>
      <p className="mt-2 text-[0.7rem] font-bold tracking-[0.18em] text-white/70 uppercase">
        Years in Boisar
        <br />
        since {school.established}
      </p>
    </div>
  )
}

export default function AboutIntro({ showButton = true, headingAs = 'h2' }) {
  const Tag = headingAs
  return (
    <section className="section overflow-hidden" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="relative pr-4 sm:pr-10">
            <div data-reveal="image" className="overflow-hidden rounded-2xl">
              <SmartImage image={media.aboutMain} ratio="4/5" />
            </div>
            <div className="absolute -top-6 -right-0 hidden w-[42%] overflow-hidden rounded-xl border-[6px] border-ivory shadow-xl sm:block" data-reveal>
              <SmartImage image={media.aboutSecondary} ratio="1/1" />
            </div>
            <YearsBadge />
          </div>

        <div className="pt-6 lg:pt-0">
          <p className="eyebrow" data-reveal>
            {aboutIntro.eyebrow}
          </p>
          <Tag id="about-title" className="mt-4 text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.7rem] lg:text-[3rem]" data-reveal>
            {aboutIntro.heading}
          </Tag>
          <p className="mt-6 font-serif text-[1.2rem] leading-relaxed text-ink/85 italic" data-reveal>
            {aboutIntro.lead}
          </p>
          <div className="prose-school mt-5 text-[1rem] leading-relaxed text-muted" data-reveal>
            {aboutIntro.body.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-stone bg-stone sm:grid-cols-4" data-reveal>
            {aboutIntro.values.map((v, i) => (
              <li key={v} className="bg-ivory px-4 py-4">
                <span className="block text-[0.65rem] font-bold tracking-[0.2em] text-bronze-deep">0{i + 1}</span>
                <span className="mt-1 block font-serif text-[1.05rem] text-ink">{v}</span>
              </li>
            ))}
          </ul>

          {showButton && (
            <div className="mt-9" data-reveal>
              <Button to="/about" variant="dark" iconRight={ArrowRight}>
                Read More About Us
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
