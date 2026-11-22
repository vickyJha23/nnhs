import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import SmartImage from '../ui/SmartImage'
import { formatDate } from '../../utils/content'

const TYPE_STYLES = {
  News: 'bg-ink text-white',
  Event: 'bg-crimson text-white',
  Announcement: 'bg-bronze-light text-ink',
  Achievement: 'bg-saffron text-ink',
  Upcoming: 'bg-white text-ink',
}

export default function NewsCard({ item, index = 0 }) {
  const date = formatDate(item.date) ?? item.dateLabel
  const external = /^https?:/.test(item.link || '')
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone bg-white transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(28_29_33/0.5)]"
      data-reveal
      style={{ '--reveal-delay': `${index * 90}ms` }}
    >
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]">
          <SmartImage image={item.image} ratio="16/10" />
        </div>
        <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-[0.65rem] font-bold tracking-[0.15em] uppercase shadow ${TYPE_STYLES[item.type] ?? TYPE_STYLES.News}`}>
          {item.type}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {date && (
          <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-muted">
            <CalendarDays size={14} aria-hidden="true" />
            <time dateTime={item.date || undefined}>{date}</time>
          </p>
        )}
        <h3 className="mt-3 text-[1.3rem] leading-snug text-ink">{item.title}</h3>
        <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-muted">{item.excerpt}</p>
        {item.link ? (
          (() => {
            const cls = 'mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-bold tracking-[0.1em] text-crimson uppercase after:absolute after:inset-0'
            const label = (
              <>
                {external ? 'Watch Video' : 'Read More'}
                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </>
            )
            return external ? (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className={cls}>
                {label}
              </a>
            ) : (
              <Link to={item.link} className={cls}>
                {label}
              </Link>
            )
          })()
        ) : (
          <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-bold tracking-[0.1em] text-muted/70 uppercase">Read More — link to be added</span>
        )}
      </div>
    </article>
  )
}
