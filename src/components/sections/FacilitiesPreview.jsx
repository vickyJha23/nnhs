import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import FacilityCard from '../cards/FacilityCard'
import { activeFacilities } from '../../data/facilitiesData'

/** Editorial grid: one tall feature tile + smaller tiles. */
export default function FacilitiesPreview() {
  const items = activeFacilities().slice(0, 4)
  if (!items.length) return null
  const [feature, ...rest] = items

  return (
    <section className="section bg-white" aria-labelledby="facilities-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="facilities-title"
            eyebrow="Campus & Facilities"
            title="Spaces that support every kind of learning"
          />
          <div data-reveal>
            <Button to="/campus-facilities" variant="outline" iconRight={ArrowRight}>
              View Campus
            </Button>
          </div>
        </div>

        {/* Phones: swipeable cards */}
        <ul className="swipe-row mt-10 sm:hidden">
          {items.map((f, i) => (
            <li key={f.key}>
              <FacilityCard facility={f} index={i} ratio="4/5" />
            </li>
          ))}
        </ul>
        {/* Tablet & desktop: editorial grid */}
        <div className="mt-14 hidden gap-5 sm:grid lg:grid-cols-2">
          <div className="lg:row-span-2">
            <FacilityCard facility={feature} index={0} ratio="4/5" large />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {rest.slice(0, 2).map((f, i) => (
              <FacilityCard key={f.key} facility={f} index={i + 1} ratio="4/5" />
            ))}
          </div>
          {rest[2] && <FacilityCard facility={rest[2]} index={3} ratioClass="aspect-[4/3] sm:aspect-[16/9]" />}
        </div>
      </div>
    </section>
  )
}
