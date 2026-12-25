import SectionHeading from '../ui/SectionHeading'
import SmartImage from '../ui/SmartImage'
import { leadership, school } from '../../data/schoolData'

export default function Leadership() {
  return (
    <section id="leadership" className="section" aria-labelledby="leadership-title">
      <div className="container-x">
        <SectionHeading id="leadership-title" align="center" eyebrow="Our Leadership" title="The people who guide our school" />
        <ul className="mx-auto mt-14 grid max-w-md gap-8 md:max-w-none md:grid-cols-3">
          {leadership.map((person, i) => (
            <li
              key={person.photo}
              className="overflow-hidden rounded-2xl border border-stone bg-white"
              data-reveal
              style={{ '--reveal-delay': `${i * 90}ms` }}
            >
              <SmartImage
                image={{ src: person.photo, alt: `${person.role}, ${school.name}` }}
                ratio="5/6"
                imgClassName="object-top"
              />
              <div className="p-5 text-center">
                <p className="text-[0.72rem] font-bold tracking-[0.18em] text-bronze-deep uppercase">{person.role}</p>
                <blockquote className="mt-4 font-serif text-[1.02rem] leading-relaxed text-ink/80 italic">“{person.quote}”</blockquote>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
