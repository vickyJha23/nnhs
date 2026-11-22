import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import SmartImage from '../ui/SmartImage'
import { stages } from '../../data/academicsData'
import { school } from '../../data/schoolData'
import Tilt3D from '../fx/Tilt3D'

/** "Explore our programmes" — photo cards per stage with a lift-and-reveal hover. */
export default function AcademicsPreview() {
  return (
    <section className="section" aria-labelledby="academics-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="academics-title"
            eyebrow="Our Programmes"
            title="A clear path from first steps to Class 10"
            intro={`${school.medium} · ${school.classes}. Each stage builds carefully on the last, so children grow in confidence year after year.`}
          />
          <div data-reveal>
            <Button to="/academics" variant="outline" iconRight={ArrowRight}>
              Explore Academics
            </Button>
          </div>
        </div>

        <ol className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {stages.map((s, i) => (
            <li key={s.key} data-reveal style={{ '--reveal-delay': `${i * 110}ms` }}>
              <Tilt3D max={7} className="h-full rounded-2xl">
              <Link
                to="/academics"
                className="group relative block h-full overflow-hidden rounded-2xl bg-ink shadow-[0_24px_50px_-30px_rgb(11_31_58/0.6)] transition-transform duration-500 ease-out-soft hover:-translate-y-1.5"
              >
                <div className="zoom-img">
                  <SmartImage image={s.image} ratio="3/4" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent transition-opacity duration-500" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <span className="text-[0.68rem] font-bold tracking-[0.2em] text-bronze-light uppercase">Stage 0{i + 1}</span>
                  <h3 className="mt-1.5 text-[1.2rem] leading-tight text-white sm:mt-2 sm:text-[1.65rem]">{s.name}</h3>
                  <p className="mt-1 text-[0.75rem] font-semibold text-white/75 sm:text-[0.85rem]">{s.range}</p>
                  <div className="hidden grid-rows-[0fr] transition-all sm:grid duration-500 ease-out-soft group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                    <p className="overflow-hidden text-[0.88rem] leading-relaxed text-white/80">
                      <span className="block pt-3">{s.focus}</span>
                    </p>
                  </div>
                  <span className="mt-4 hidden h-10 w-10 sm:inline-flex items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-bronze-light group-hover:bg-bronze-light group-hover:text-ink">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
              </Tilt3D>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
