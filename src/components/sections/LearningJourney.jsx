import { Award, Baby, BookOpen, GraduationCap, Microscope, Shapes, Sparkles } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Doodles from '../fx/Doodles'

const steps = [
  { icon: Baby, title: 'Nursery', text: 'First friendships, rhymes and play' },
  { icon: Shapes, title: 'Jr. & Sr. KG', text: 'Letters, numbers and confidence' },
  { icon: BookOpen, title: 'Classes 1–4', text: 'Strong reading, writing & maths' },
  { icon: Microscope, title: 'Classes 5–7', text: 'Projects, science and curiosity' },
  { icon: Sparkles, title: 'Classes 8–9', text: 'Deeper subjects & study habits' },
  { icon: Award, title: 'Class 10 · SSC', text: 'Board preparation & guidance' },
  { icon: GraduationCap, title: 'Bright Future', text: 'Ready for the next chapter' },
]

/** Animated "learning journey" path — Nursery to SSC board. */
export default function LearningJourney() {
  return (
    <section className="section relative overflow-hidden bg-sand" aria-labelledby="journey-title">
      <Doodles opacity={0.14} />
      <div className="container-x relative">
        <SectionHeading id="journey-title" align="center" eyebrow="The NNHS Journey" title="From first steps to the SSC Board" intro="One school, one continuous journey — every stage guided by teachers who know your child." />
        <div className="relative mt-16" data-reveal="fade">
          {/* Desktop wave path */}
          <svg className="absolute inset-x-0 top-[38px] hidden h-24 w-full lg:block" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="journey-path"
              d="M0,50 C100,0 150,100 200,50 S300,0 400,50 S500,100 600,50 S700,0 800,50 S900,100 1000,50 S1100,0 1200,50"
              fill="none"
              stroke="url(#jg)"
              strokeWidth="3"
              strokeDasharray="1400"
              strokeDashoffset="1400"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="jg" x1="0" x2="1">
                <stop offset="0" stopColor="#a51f2b" />
                <stop offset="0.5" stopColor="#f0901f" />
                <stop offset="1" stopColor="#c29437" />
              </linearGradient>
            </defs>
          </svg>
          <ol className="relative grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-7">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={`group text-center ${i % 2 ? 'lg:mt-16' : ''}`} data-reveal style={{ '--reveal-delay': `${300 + i * 150}ms` }}>
                <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-sand bg-ink text-bronze-light shadow-[0_18px_40px_-15px_rgb(11_31_58/0.7)] transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[360deg] group-hover:bg-crimson group-hover:text-white">
                  <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-bronze-light text-[0.7rem] font-bold text-ink">{i + 1}</span>
                </span>
                <h3 className="mt-4 font-sans text-[0.98rem] font-bold text-ink">{title}</h3>
                <p className="mx-auto mt-1 max-w-[10rem] text-[0.82rem] leading-snug text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
