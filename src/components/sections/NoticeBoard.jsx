import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import { notices } from '../../data/noticesData'

export default function NoticeBoard() {
  if (!notices.length) return null
  return (
    <section className="section bg-sand" aria-labelledby="notice-title">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="notice-title" eyebrow="Notice Board" title="Important information" intro="Quick updates for parents and students." />
        <ul className="divide-y divide-stone overflow-hidden rounded-2xl border border-stone bg-white" data-reveal>
          {notices.map((n) => (
            <li key={n.title}>
              <Link to={n.to} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-sand/60 sm:px-6">
                <span className="w-24 shrink-0 text-[0.65rem] font-bold tracking-[0.15em] text-crimson uppercase">{n.tag}</span>
                <span className="flex-1 text-[0.95rem] leading-snug text-ink">{n.title}</span>
                <ArrowRight size={16} className="shrink-0 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
