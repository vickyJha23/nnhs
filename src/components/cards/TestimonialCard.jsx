import { Quote } from 'lucide-react'

export default function TestimonialCard({ item, index = 0 }) {
  const initials = item.name
    .replace(/[[\]]/g, '')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
  return (
    <figure
      className="flex h-full flex-col rounded-2xl border border-stone bg-white p-8 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgb(28_29_33/0.4)]"
      data-reveal
      style={{ '--reveal-delay': `${index * 90}ms` }}
    >
      <Quote size={32} className="text-bronze" aria-hidden="true" />
      <blockquote className="mt-5 flex-1 font-serif text-[1.2rem] leading-relaxed text-ink italic">“{item.quote}”</blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-stone pt-6">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand font-serif text-ink" aria-hidden="true">
          {initials}
        </span>
        <span>
          <span className="block text-[0.95rem] font-bold text-ink">{item.name}</span>
          <span className="block text-[0.8rem] text-muted">{item.relation}</span>
        </span>
      </figcaption>
    </figure>
  )
}
