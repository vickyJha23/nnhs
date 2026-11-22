import { trustPillars } from '../../data/homeData'
import { getIcon } from '../ui/icons'

export default function TrustBar() {
  return (
    <section id="trust" aria-label="What we stand for" className="relative z-10 bg-white pt-14 md:pt-16">
      <div className="container-x">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-stone bg-white shadow-[0_30px_60px_-35px_rgb(28_29_33/0.45)] lg:grid-cols-4">
          {trustPillars.map((p, i) => {
            const Icon = getIcon(p.icon)
            return (
              <li
                key={p.title}
                data-reveal
                style={{ '--reveal-delay': `${i * 80}ms` }}
                className="group relative border-stone p-5 transition-colors duration-300 hover:bg-ivory sm:p-7 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand text-crimson transition-all duration-300 group-hover:bg-crimson group-hover:text-white">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" className="bounce-on-hover" />
                </span>
                <h3 className="mt-4 font-sans text-[0.95rem] font-bold text-ink sm:text-[1rem]">{p.title}</h3>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">{p.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
