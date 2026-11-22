import SectionHeading from '../ui/SectionHeading'
import { whyChoose } from '../../data/homeData'

export default function WhyChoose() {
  return (
    <section className="bg-grain section relative overflow-hidden bg-ink text-white" aria-labelledby="why-title">
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="why-title"
            light
            eyebrow="Why New National"
            title="What makes a school worth trusting"
            intro="The things parents in Boisar tell us matter most — and the things we work at every single day."
          />
        </div>

        <p className="mt-6 text-[0.75rem] font-semibold text-white/50 md:hidden">Swipe to see more →</p>
        <ol className="swipe-row mt-10 md:mx-0 md:mt-14 md:grid md:gap-px md:overflow-hidden md:rounded-2xl md:border md:border-white/10 md:bg-white/10 md:p-0 md:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 90}ms` }}
              className="group relative rounded-2xl border border-white/10 bg-ink p-7 transition-colors duration-500 hover:bg-ink-2 md:rounded-none md:border-0 md:p-10"
            >
              <span className="font-serif text-[2.6rem] leading-none text-bronze-light/80 transition-colors duration-300 group-hover:text-bronze-light">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-[1.35rem] leading-snug text-white">{item.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/65">{item.text}</p>
              <span
                className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-crimson via-saffron to-bronze-light transition-all duration-500 ease-out-soft group-hover:w-full"
                aria-hidden="true"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
