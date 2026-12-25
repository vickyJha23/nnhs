import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import { philosophy, stages } from '../data/academicsData'
import { media } from '../data/media'
import { school } from '../data/schoolData'
import { useSeo } from '../hooks/useSeo'

export default function Academics() {
  useSeo({
    title: 'Academics',
    description: `Academics at New National High School, Boisar (W): ${school.medium} education, ${school.classes} — our learning approach and curriculum stages.`,
    path: '/academics',
  })

  return (
    <>
      <PageHero
        breadcrumb="Academics"
        eyebrow="Academics"
        title="Learning that lasts beyond the exam"
        intro={`${school.medium} · ${school.classes} · ${school.affiliation}`}
        image={media.academics}
      />

      {/* Philosophy */}
      <section className="section" aria-labelledby="philosophy-title">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow" data-reveal>
              Academic Philosophy
            </p>
            <h2 id="philosophy-title" className="mt-4 text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.7rem]" data-reveal>
              {philosophy.heading}
            </h2>
            <div className="prose-school mt-6 text-[1.02rem] leading-relaxed text-muted" data-reveal>
              {philosophy.body.map((p) => (
                <p key={p.slice(0, 16)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum stages */}
      <section className="section bg-sand" aria-labelledby="curriculum-title">
        <div className="container-x">
          <SectionHeading
            id="curriculum-title"
            eyebrow="Curriculum"
            title="Four stages, one continuous journey"
            intro={`Curriculum aligned to the ${school.affiliation}.`}
          />
          <ol className="mt-14 space-y-5">
            {stages.map((s, i) => (
              <li
                key={s.key}
                className="grid gap-6 rounded-2xl border border-stone bg-white p-7 md:grid-cols-[auto_1fr_1.2fr] md:items-start md:gap-10 md:p-9"
                data-reveal
              >
                <span className="font-serif text-[3rem] leading-none text-bronze">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[1.7rem]">{s.name}</h3>
                  <p className="mt-1 text-[0.9rem] font-semibold text-crimson">{s.range}</p>
                </div>
                <div>
                  <p className="leading-relaxed text-body">{s.focus}</p>
                  <p className="mt-3 text-[0.85rem] text-muted">{s.subjects}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AdmissionCTA />
    </>
  )
}
