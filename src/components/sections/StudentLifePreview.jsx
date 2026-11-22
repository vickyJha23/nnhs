import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import SmartImage from '../ui/SmartImage'
import VideoFeature from './VideoFeature'
import { studentLife } from '../../data/studentLifeData'
import { school } from '../../data/schoolData'

export default function StudentLifePreview() {
  const highlights = studentLife.slice(0, 4)
  return (
    <section className="section overflow-hidden" aria-labelledby="life-title">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <SectionHeading
            id="life-title"
            eyebrow="Student Life"
            title="Every day, more than a timetable"
            intro="Sport, stage, celebration and friendship — the moments that make school years unforgettable, and that shape who children become."
          />
          <div className="flex lg:justify-end" data-reveal>
            <Button to="/student-life" variant="outline" iconRight={ArrowRight}>
              Discover Student Life
            </Button>
          </div>
        </div>

        <div className={`mt-14 grid gap-6 ${school.featuredVideoId ? 'lg:grid-cols-[1.25fr_1fr]' : ''}`}>
          {school.featuredVideoId && <VideoFeature className="lg:aspect-auto lg:h-full lg:min-h-[420px]" />}
          <ul className="grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <li key={h.key} className="group" data-reveal style={{ '--reveal-delay': `${i * 70}ms` }}>
                <div className="overflow-hidden rounded-xl">
                  <div className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]">
                    <SmartImage image={h.image} ratio="4/3" />
                  </div>
                </div>
                <h3 className="mt-3 font-sans text-[0.95rem] font-bold text-ink">{h.title}</h3>
                <p className="mt-1 hidden text-[0.85rem] leading-snug text-muted sm:block">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
