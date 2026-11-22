import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import SmartImage from '../ui/SmartImage'
import { getGallery } from '../../services/contentService'

/** Two counter-scrolling rows of photos. Pauses on hover; static for reduced motion. */
export default function PhotoMarquee() {
  const items = getGallery().filter((g) => g.src)
  if (items.length < 4) return null
  const half = Math.ceil(items.length / 2)
  const rows = [items.slice(0, half), items.slice(half)]

  return (
    <section className="section overflow-hidden bg-sand" aria-labelledby="gallery-title">
      <div className="container-x mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="gallery-title" eyebrow="Gallery" title="Moments from New National" intro="Classrooms, celebrations, sport and friendship — a glimpse of everyday school life." />
        <div data-reveal>
          <Button to="/gallery" variant="outline" iconRight={ArrowRight}>
            View Full Gallery
          </Button>
        </div>
      </div>
      <div className="marquee-pause space-y-4" aria-hidden="true">
        {rows.map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <div
              className="animate-marquee flex shrink-0 gap-4 pr-4"
              style={{ '--speed': `${70 + r * 15}s`, animationDirection: r ? 'reverse' : 'normal' }}
            >
              {[...row, ...row].map((item, i) => (
                <div key={i} className="group h-48 shrink-0 overflow-hidden rounded-xl sm:h-64" style={{ aspectRatio: `${item.w}/${item.h}` }}>
                  <div className="zoom-img h-full">
                    <SmartImage image={item} fill={false} ratio={`${item.w}/${item.h}`} className="h-full" sizes="400px" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
