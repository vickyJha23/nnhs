import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import NewsCard from '../cards/NewsCard'
import { getEvents } from '../../services/contentService'
import { hasPlaceholder } from '../../utils/content'

/** `hidePlaceholders` keeps unfinished cards off the home page until real news is added. */
export default function NewsSection({ limit = 3, showButton = true, heading = 'h2', hidePlaceholders = true, showHeading = true }) {
  const items = getEvents()
    .filter((e) => !hidePlaceholders || !hasPlaceholder(e.title))
    .slice(0, limit)
  if (!items.length) return null
  return (
    <section className="section bg-white" aria-labelledby="news-title">
      <div className="container-x">
        <div className={showHeading ? 'flex flex-col justify-between gap-8 md:flex-row md:items-end' : 'sr-only'}>
          <SectionHeading id="news-title" as={heading} eyebrow="News & Events" title="Life at school, as it happens" />
          {showButton && (
            <div data-reveal>
              <Button to="/news" variant="outline" iconRight={ArrowRight}>
                All News & Events
              </Button>
            </div>
          )}
        </div>
        <ul className="swipe-row mt-10 md:mx-0 md:mt-14 md:grid md:gap-6 md:overflow-visible md:p-0 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.id} className="relative">
              <NewsCard item={item} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
