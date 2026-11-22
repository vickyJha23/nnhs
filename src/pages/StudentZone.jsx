import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, ArrowUpRight, BookMarked, BookOpen, CalendarDays, CheckCircle2, Download, ExternalLink, FileText, Gamepad2, LifeBuoy, Lightbulb, Link2, Phone, Search, Smile, Timer } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import Tilt3D from '../components/fx/Tilt3D'
import FunZone from '../components/sections/FunZone'
import FocusTools from '../components/sections/FocusTools'
import KidsZone from '../components/sections/KidsZone'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { sscPapers, sscSourceAllYears, sscSubjects, sscYears } from '../data/sscPapersData'
import { examChecklist, resources, subjectTips, weeklyPlan } from '../data/studentZoneData'
import { school as img } from '../data/media'
import { school } from '../data/schoolData'
import { telHref } from '../utils/content'
import { whatsappLink } from '../utils/whatsapp'
import { useSeo } from '../hooks/useSeo'

const SECTIONS = [
  { id: 'papers', label: 'Question Papers', icon: FileText, desc: `${sscYears.length * sscSubjects.length} SSC papers · ${sscYears.length} years`, color: 'from-crimson to-crimson-deep' },
  { id: 'resources', label: 'Study Resources', icon: Link2, desc: 'Official textbooks & learning sites', color: 'from-ink-3 to-ink' },
  { id: 'prep', label: 'Exam Preparation', icon: Lightbulb, desc: 'Tips, checklist & weekly planner', color: 'from-[#1f8f4e] to-[#156b3a]' },
  { id: 'focus', label: 'Focus Tools', icon: Timer, desc: 'Timer, word of the day & goals', color: 'from-[#1f5fa8] to-ink-3' },
  { id: 'fun', label: 'Play Zone', icon: Gamepad2, desc: 'Quiz, maths sprint & facts', color: 'from-saffron to-[#c46a0c]' },
  { id: 'kids', label: 'Kids Zone', icon: Smile, desc: 'Games for Nursery–Class 4', color: 'from-[#e8475f] to-[#b8324a]' },
]

/** Highlights the sub-nav tab for the section in view. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)))
    return () => io.disconnect()
  }, [ids])
  return active
}

function Papers() {
  const [year, setYear] = useState(sscYears[0])
  const [q, setQ] = useState('')
  const subjects = useMemo(() => {
    const s = q.trim().toLowerCase()
    return sscSubjects.filter((sub) => !s || `${sub.name} ${sub.note} ${sub.group}`.toLowerCase().includes(s))
  }, [q])
  const papers = sscPapers[year].papers

  return (
    <section id="papers" className="section scroll-mt-32" aria-labelledby="papers-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="papers-title" eyebrow="01 · SSC Board · English Medium" title="Previous Year Question Papers" intro="Choose an exam year, then view online or download the PDF for any subject." />
          <label className="relative w-full lg:w-80" data-reveal>
            <span className="sr-only">Search subjects</span>
            <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search subject…" className="field-input pl-11" />
          </label>
        </div>

        <div className="no-scrollbar -mx-4 mt-10 overflow-x-auto px-4" role="tablist" aria-label="Exam year">
          <div className="flex w-max gap-2 rounded-full border border-stone bg-sand p-1.5">
            {sscYears.map((y) => (
              <button key={y} role="tab" type="button" aria-selected={year === y} onClick={() => setYear(y)} className={`h-11 rounded-full px-6 text-[0.85rem] font-bold transition-all duration-300 ${year === y ? 'bg-ink text-white shadow-lg' : 'text-ink hover:bg-white'}`}>
                {sscPapers[y].label}
              </button>
            ))}
          </div>
        </div>

        {/* Phones: compact rows */}
        <ul key={`m-${year}`} className="mt-8 space-y-3 sm:hidden" aria-label={`${sscPapers[year].label} papers`}>
          {subjects.map((sub, i) => {
            const p = papers[sub.key]
            return (
              <li key={sub.key} className="page-enter flex items-stretch overflow-hidden rounded-2xl border border-stone bg-white shadow-[0_12px_30px_-24px_rgb(11_31_58/0.6)]" style={{ animationDelay: `${i * 30}ms` }}>
                <span className={`w-2 shrink-0 bg-gradient-to-b ${sub.color}`} aria-hidden="true" />
                <div className="min-w-0 flex-1 px-4 py-3.5">
                  <p className="text-[0.72rem] font-bold tracking-[0.14em] text-muted uppercase">{sub.group}</p>
                  <h3 className="mt-0.5 font-serif text-[1.08rem] leading-snug text-ink">{sub.name}</h3>
                  <p className="text-[0.8rem] text-muted">{sub.note}{p?.caution ? ` · ⚠ ${p.caution}` : ''}</p>
                </div>
                <div className="flex shrink-0 flex-col justify-center gap-2 pr-3">
                  <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 min-w-[76px] items-center justify-center gap-1.5 rounded-full bg-crimson px-3 text-[0.75rem] font-bold text-white uppercase" aria-label={`Download ${sub.name} ${sub.note} ${sscPapers[year].label} PDF`}>
                    <Download size={15} aria-hidden="true" /> PDF
                  </a>
                  {p.view && (
                    <a href={p.view} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 min-w-[76px] items-center justify-center gap-1.5 rounded-full border border-ink/15 px-3 text-[0.75rem] font-bold text-ink uppercase" aria-label={`View ${sub.name} ${sub.note} ${sscPapers[year].label} online`}>
                      <ExternalLink size={14} aria-hidden="true" /> View
                    </a>
                  )}
                </div>
              </li>
            )
          })}
        </ul>

        <ul key={year} className="mt-10 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3" role="tabpanel" aria-label={`${sscPapers[year].label} papers`}>
          {subjects.map((sub, i) => {
            const p = papers[sub.key]
            return (
              <li key={sub.key} className="page-enter" style={{ animationDelay: `${i * 40}ms` }}>
                <Tilt3D max={4} className="h-full rounded-2xl">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone bg-white shadow-[0_20px_45px_-35px_rgb(11_31_58/0.6)]">
                    <div className={`relative bg-gradient-to-br ${sub.color} p-6 text-white`}>
                      <FileText size={64} strokeWidth={1} className="absolute -right-2 -bottom-3 text-white/15" aria-hidden="true" />
                      <p className="text-[0.65rem] font-bold tracking-[0.2em] text-white/75 uppercase">{sub.group}</p>
                      <h3 className="mt-2 font-serif text-[1.35rem] leading-tight text-white">{sub.name}</h3>
                      <p className="mt-1 text-[0.85rem] text-white/85">{sub.note}</p>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-muted">
                        <BookOpen size={15} aria-hidden="true" /> SSC Board · {sscPapers[year].label}
                      </p>
                      {p?.caution && (
                        <p className="mt-2 flex items-start gap-1.5 text-[0.75rem] text-crimson">
                          <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {p.caution}
                        </p>
                      )}
                      <div className="mt-auto flex gap-2 pt-5">
                        <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-crimson text-[0.78rem] font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-crimson-deep" aria-label={`Download ${sub.name} ${sub.note} ${sscPapers[year].label} PDF`}>
                          <Download size={16} aria-hidden="true" /> PDF
                        </a>
                        {p.view && (
                          <a href={p.view} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-ink/15 text-[0.78rem] font-bold tracking-[0.06em] text-ink uppercase transition-colors hover:border-ink hover:bg-ink hover:text-white" aria-label={`View ${sub.name} ${sub.note} ${sscPapers[year].label} online`}>
                            <ExternalLink size={15} aria-hidden="true" /> View
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Tilt3D>
              </li>
            )
          })}
        </ul>
        {!subjects.length && <p className="mt-10 text-center text-muted">No subject matches “{q}”.</p>}
        <p className="mt-8 text-[0.8rem] leading-relaxed text-muted">
          Past Maharashtra State Board SSC papers, linked from publicly available sources.{' '}
          <a href={sscSourceAllYears} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
            Browse all years
          </a>
          .
        </p>
      </div>
    </section>
  )
}

function Resources() {
  return (
    <section id="resources" className="section scroll-mt-32 bg-sand" aria-labelledby="res-title">
      <div className="container-x">
        <SectionHeading id="res-title" eyebrow="02 · Study Resources" title="Trusted places to learn" intro="Official textbooks and free government learning platforms — safe, reliable and free for every student." />
        <ul className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {resources.map((r, i) => (
            <li key={r.title} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-2xl border border-stone bg-white p-5 transition-all sm:p-7 duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_25px_50px_-30px_rgb(11_31_58/0.5)]">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-white ${r.color}`}>
                    <BookMarked size={22} aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-sand px-3 py-1 text-[0.65rem] font-bold tracking-[0.15em] text-muted uppercase">{r.tag}</span>
                </div>
                <h3 className="mt-5 text-[1.25rem] text-ink">{r.title}</h3>
                <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-muted">{r.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-bold tracking-[0.08em] text-crimson uppercase">
                  Visit <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Prep() {
  return (
    <section id="prep" className="section scroll-mt-32" aria-labelledby="prep-title">
      <div className="container-x">
        <SectionHeading id="prep-title" eyebrow="03 · Exam Preparation" title="Prepare smart for the SSC Board" intro="Subject-wise tips from good study practice, an exam-day checklist and a simple weekly plan to stay on track." />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Subject tips */}
          <div className="rounded-3xl border border-stone bg-white p-6 sm:p-8" data-reveal>
            <h3 className="flex items-center gap-2 text-[1.35rem]">
              <Lightbulb className="text-saffron" size={22} aria-hidden="true" /> Subject-wise tips
            </h3>
            <ul className="mt-6 divide-y divide-stone">
              {subjectTips.map((t) => (
                <li key={t.s} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <span className="font-bold text-ink">{t.s}</span>
                  <span className="text-[0.92rem] leading-relaxed text-muted">{t.t}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Exam-day checklist */}
          <div className="bg-grain relative rounded-3xl bg-ink p-6 text-white sm:p-8" data-reveal style={{ '--reveal-delay': '100ms' }}>
            <h3 className="flex items-center gap-2 text-[1.35rem] text-white">
              <CheckCircle2 className="text-bronze-light" size={22} aria-hidden="true" /> Exam-day checklist
            </h3>
            <ul className="mt-6 space-y-3.5">
              {examChecklist.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[0.93rem] text-white/85">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-bronze-light/60 text-bronze-light">
                    <CheckCircle2 size={13} aria-hidden="true" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Weekly planner */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-stone bg-white" data-reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone bg-sand/60 px-6 py-5 sm:px-8">
            <h3 className="flex items-center gap-2 text-[1.35rem]">
              <CalendarDays className="text-crimson" size={22} aria-hidden="true" /> Sample weekly study planner
            </h3>
            <span className="text-[0.8rem] text-muted">2 focused sessions a day · adjust to your timetable</span>
          </div>
          {/* Phones: stacked day cards */}
          <ul className="divide-y divide-stone sm:hidden">
            {weeklyPlan.map((r, i) => (
              <li key={r.d} className={`flex items-center gap-4 px-5 py-3.5 ${i >= 5 ? 'bg-[#fff8ea]' : ''}`}>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-[0.8rem] font-bold text-white">{r.d}</span>
                <span className="text-[0.9rem] leading-snug text-body">
                  {r.a}
                  <span className="text-muted"> · {r.b}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[560px] text-left text-[0.92rem]">
              <thead>
                <tr className="text-[0.7rem] font-bold tracking-[0.15em] text-muted uppercase">
                  <th className="px-6 py-3 sm:px-8">Day</th>
                  <th className="px-6 py-3">Session 1</th>
                  <th className="px-6 py-3">Session 2</th>
                </tr>
              </thead>
              <tbody>
                {weeklyPlan.map((r, i) => (
                  <tr key={r.d} className={`border-t border-stone ${i >= 5 ? 'bg-[#fff8ea]' : ''}`}>
                    <td className="px-6 py-3.5 font-bold text-ink sm:px-8">{r.d}</td>
                    <td className="px-6 py-3.5 text-body">{r.a}</td>
                    <td className="px-6 py-3.5 text-body">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function StudentZone() {
  useSeo({
    title: 'Student Zone — SSC Papers, Resources & Exam Prep',
    description: 'NNHS Student Zone: Maharashtra SSC (Class 10) previous year question papers 2022–2026 (English medium), official study resources, exam preparation tips and fun learning.',
    path: '/student-zone',
  })
  const active = useActiveSection(useMemo(() => SECTIONS.map((s) => s.id), []))
  const tabsRef = useRef(null)
  // Keep the active tab visible in the scrollable sub-nav (phones)
  useEffect(() => {
    const box = tabsRef.current
    const el = box?.querySelector('[aria-current="true"]')
    if (box && el) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [active])
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const tel = telHref()
  const wa = whatsappLink(`Hello, I am a student of ${school.name} and I have a question.`)

  return (
    <>
      <PageHero
        breadcrumb="Student Zone"
        eyebrow={`${greeting}, student! 👋`}
        title="Everything students need, in one place"
        intro="Board papers, trusted study resources, focus tools, a Play Zone for older students and a Kids Zone for our youngest learners."
        image={img('girl-artwork', 'Student working in class')}
      >
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {SECTIONS.map(({ id, label, icon: Icon, desc, color }) => (
            <li key={id}>
              <a href={`#${id}`} className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.08] p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.14] sm:p-5">
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color} shadow-lg`}>
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="mt-3 font-serif text-[1.05rem] leading-tight text-white sm:text-[1.15rem]">{label}</span>
                <span className="mt-1 text-[0.75rem] text-white/65">{desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Sticky sub-navigation */}
      <nav aria-label="Student Zone sections" className="sticky top-[72px] z-30 border-b border-stone bg-white/95 shadow-sm backdrop-blur-md">
        <div ref={tabsRef} className="container-x no-scrollbar flex gap-1 overflow-x-auto py-2">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[0.82rem] font-bold transition-all duration-300 ${active === id ? 'bg-ink text-white' : 'text-ink hover:bg-sand'}`}
            >
              <Icon size={16} aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
      </nav>

      <Papers />
      <Resources />
      <Prep />
      <FocusTools />
      <div id="fun" className="scroll-mt-32">
        <FunZone />
      </div>
      <KidsZone />

      {/* Help strip */}
      <section className="pb-20" aria-labelledby="help-title">
        <div className="container-x">
          <div className="bg-grain relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-crest-pattern p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <LifeBuoy size={24} className="text-bronze-light" aria-hidden="true" />
              </span>
              <div>
                <h2 id="help-title" className="text-[1.6rem] text-white">
                  Stuck on a topic? Ask your teacher.
                </h2>
                <p className="mt-1 text-white/70">Our teachers are happy to help — bring your questions to class or contact the school office.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {wa && (
                <Button href={wa} variant="whatsapp" icon={WhatsAppIcon}>
                  WhatsApp
                </Button>
              )}
              {tel && (
                <Button href={tel} variant="outline-light" icon={Phone}>
                  Call School
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
