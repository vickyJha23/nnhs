import { ArrowRight, FileText } from 'lucide-react'
import Button from '../ui/Button'
import TileBar from '../ui/TileBar'
import { sscSubjects, sscYears } from '../../data/sscPapersData'

/** Home teaser for the SSC previous-papers library, with a floating 3D paper stack. */
export default function PapersBand() {
  return (
    <section className="section overflow-hidden" aria-labelledby="papers-band-title">
      <div className="container-x">
        <div className="bg-grain relative grid items-center gap-12 overflow-hidden rounded-[2rem] bg-crest-pattern px-6 py-14 text-white sm:px-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal>
            <TileBar />
            <p className="mt-6 text-[0.72rem] font-bold tracking-[0.25em] text-bronze-light uppercase">Student Zone</p>
            <h2 id="papers-band-title" className="mt-3 text-[2.1rem] leading-[1.08] text-white sm:text-[2.8rem]">
              {sscYears.length} years of SSC board papers. <span className="text-shimmer italic">Free.</span>
            </h2>
            <p className="mt-5 max-w-lg text-white/75">
              Every English-medium subject from March {sscYears[sscYears.length - 1]} to March {sscYears[0]} — plus official study resources, exam tips, a weekly planner and a fun quiz.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-[0.75rem] font-semibold">
              {['Question Papers', 'Study Resources', 'Exam Prep', 'Focus Tools', 'Play Zone', 'Kids Zone'].map((t) => (
                <li key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/student-zone" variant="bronze" size="lg" iconRight={ArrowRight} className="btn-shine">
                Open Student Zone
              </Button>
            </div>
          </div>
          {/* 3D floating paper stack */}
          <div className="relative mx-auto h-[300px] w-full max-w-[380px] [perspective:1000px]" aria-hidden="true">
            {sscSubjects.slice(0, 5).map((s, i) => (
              <div
                key={s.key}
                className={`animate-float absolute inset-x-6 h-[210px] rounded-2xl bg-gradient-to-br ${s.color} p-5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] ring-1 ring-white/10`}
                style={{
                  top: `${i * 18}px`,
                  transform: `rotateX(18deg) rotateZ(${(i - 2) * 4}deg) translateZ(${i * 20}px)`,
                  animationDelay: `${i * 0.4}s`,
                }}
              >
                <div className="flex items-center justify-between">
                  <FileText size={26} className="text-white/80" />
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.6rem] font-bold tracking-widest uppercase">SSC {sscYears[i % sscYears.length]}</span>
                </div>
                <p className="mt-6 font-serif text-[1.3rem] leading-tight">{s.name}</p>
                <p className="text-[0.8rem] text-white/75">{s.note}</p>
                <div className="mt-5 space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/20" />
                  <div className="h-1.5 w-4/5 rounded bg-white/20" />
                  <div className="h-1.5 w-2/3 rounded bg-white/20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
