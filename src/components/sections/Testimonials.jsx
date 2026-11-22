import SectionHeading from '../ui/SectionHeading'
import TestimonialCard from '../cards/TestimonialCard'
import { getTestimonials } from '../../services/contentService'
import { hasPlaceholder } from '../../utils/content'

/** Shows only genuine testimonials — placeholder entries are hidden until replaced. */
export default function Testimonials() {
  const items = getTestimonials().filter((t) => !hasPlaceholder(t.quote))
  if (!items.length) return null
  return (
    <section className="section" aria-labelledby="voices-title">
      <div className="container-x">
        <SectionHeading id="voices-title" align="center" eyebrow="Parent Voices" title="In the words of our families" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <li key={i}>
              <TestimonialCard item={t} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
