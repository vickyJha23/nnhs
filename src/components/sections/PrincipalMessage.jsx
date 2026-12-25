import { Quote } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import TileBar from '../ui/TileBar'
import { Crest } from '../ui/Logo'
import { school } from '../../data/schoolData'

/**
 * DRAFT MESSAGE — written as editable placeholder copy.
 * Replace with the principal's own words before launch.
 */
const message = [
  'Dear parents and students, welcome to New National High School.',
  'Every child who walks through our gates brings a unique set of talents and dreams. Our responsibility is to give them a strong foundation of knowledge, the discipline to use it well, and the values that will guide them throughout life.',
  'We see education as a partnership between school and home. I invite you to visit us, meet our teachers and see for yourself the care we put into every child’s journey.',
]

export default function PrincipalMessage({ id = 'principal', showPhoto = true }) {
  const p = school.principal
  return (
    <section id={id} className="section bg-sand" aria-labelledby="principal-title">
      <div className={`container-x ${showPhoto ? 'grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20' : 'max-w-3xl'}`}>
        {showPhoto && (
          <figure className="relative mx-auto mb-6 w-full max-w-md" data-reveal>
            <div className="absolute -inset-3 rounded-[1.75rem] border border-bronze/30" aria-hidden="true" />
            {p.photo ? (
              <SmartImage image={{ src: p.photo, alt: `${p.title}, ${school.name}` }} ratio="3/4" className="rounded-3xl" />
            ) : (
              // Until the principal's photo is added, show the crest on a formal navy panel
              <div className="bg-grain relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-3xl bg-crest-pattern">
                <div className="absolute inset-[20%] rounded-full bg-bronze/25 blur-3xl" aria-hidden="true" />
                <Crest width={190} className="relative drop-shadow-[0_24px_30px_rgb(0_0_0/0.5)]" />
              </div>
            )}
            <figcaption className="absolute right-4 -bottom-6 left-4 rounded-xl bg-white px-5 py-4 text-center shadow-xl">
              <p className="text-[0.72rem] font-bold tracking-[0.18em] text-bronze-deep uppercase">{p.title}</p>
            </figcaption>
          </figure>
        )}

        <div className="pt-8 lg:pt-0">
          <p className="eyebrow" data-reveal>
            Leadership
          </p>
          <h2 id="principal-title" className="mt-4 text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.7rem]" data-reveal>
            A Message from the Principal
          </h2>
          <blockquote className="relative mt-8" data-reveal>
            <Quote size={44} className="absolute -top-3 -left-2 text-bronze/25" aria-hidden="true" />
            <div className="prose-school relative space-y-4 pl-6 text-[1.05rem] leading-relaxed text-body sm:pl-10">
              {message.map((para, i) => (
                <p key={i} className={i === 0 ? 'font-serif text-[1.3rem] leading-snug text-ink italic' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </blockquote>
          <div className="mt-8 flex items-center gap-4 pl-6 sm:pl-10" data-reveal>
            <TileBar size="sm" />
            <p className="text-[0.9rem] text-muted">
              <span className="font-semibold text-ink">{p.title}</span> · {school.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
