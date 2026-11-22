import { Check } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import SmartImage from '../components/ui/SmartImage'
import { getIcon } from '../components/ui/icons'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import { beyondTextbooks, development, philosophy, results, stages } from '../data/academicsData'
import { media } from '../data/media'
import { school } from '../data/schoolData'
import { useSeo } from '../hooks/useSeo'

export default function Academics() {
  useSeo({
    title: 'Academics',
    description: `Academics at New National High School, Boisar (W): ${school.medium} education, ${school.classes} — our learning approach, curriculum stages and learning beyond textbooks.`,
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
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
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
          <div data-reveal="image" className="overflow-hidden rounded-2xl">
            <SmartImage image={media.academics} ratio="5/4" />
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
            intro={`Curriculum aligned to the ${school.affiliation}. Subject details below are to be confirmed by the school office.`}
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

      {/* Beyond textbooks */}
      <section className="section" aria-labelledby="beyond-title">
        <div className="container-x">
          <SectionHeading id="beyond-title" align="center" eyebrow="Learning Beyond Textbooks" title="Curious minds learn by doing" />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-3">
            {beyondTextbooks.map((b, i) => {
              const Icon = getIcon(b.icon)
              return (
                <li key={b.title} className="group bg-ivory p-8 transition-colors duration-300 hover:bg-white" data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
                  <Icon size={28} strokeWidth={1.5} className="text-crimson transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true" />
                  <h3 className="mt-5 text-[1.35rem]">{b.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{b.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Student development */}
      <section className="bg-grain section relative bg-ink text-white" aria-labelledby="dev-title">
        <div className="container-x relative">
          <SectionHeading id="dev-title" light eyebrow="Student Development" title="Growing minds — and growing people" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {development.map((d, i) => (
              <div key={d.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10" data-reveal style={{ '--reveal-delay': `${i * 100}ms` }}>
                <h3 className="text-[1.6rem] text-white">{d.title}</h3>
                <ul className="mt-6 space-y-4">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 text-white/80">
                      <Check size={20} className="mt-0.5 shrink-0 text-bronze-light" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="section" aria-labelledby="results-title">
        <div className="container-x">
          <SectionHeading id="results-title" eyebrow="Results" title="Board examination results" />
          {results.length ? (
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {results.map((r) => (
                <li key={r.year} className="rounded-2xl border border-stone bg-white p-6">
                  <p className="text-[0.75rem] font-bold tracking-[0.2em] text-muted uppercase">{r.year}</p>
                  <p className="mt-2 font-serif text-[2.4rem] text-ink">{r.value}</p>
                  <p className="text-muted">{r.label}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 max-w-2xl rounded-2xl border border-dashed border-bronze/40 bg-sand/50 p-6 text-muted" data-reveal>
              [ADD VERIFIED CLASS 10 RESULTS] — For the latest results, please contact the school office.
            </p>
          )}
        </div>
      </section>

      <AdmissionCTA />
    </>
  )
}
