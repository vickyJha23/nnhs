import { Compass, Eye, Target } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Crest3D from '../components/fx/Crest3D'
import SaraswatiVandana from '../components/sections/SaraswatiVandana'
import AboutIntro from '../components/sections/AboutIntro'
import PrincipalMessage from '../components/sections/PrincipalMessage'
import Leadership from '../components/sections/Leadership'
import ClassroomVideo from '../components/sections/ClassroomVideo'
import WhyChoose from '../components/sections/WhyChoose'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import { media } from '../data/media'
import { school } from '../data/schoolData'
import { useSeo } from '../hooks/useSeo'
import { isPlaceholder } from '../utils/content'

// Vision & mission — editable drafts. Replace with the school's official statements.
const pillars = [
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To be a school where every child discovers their potential and grows into a capable, confident and responsible citizen.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To provide sound academic learning in a disciplined, caring environment, and to nurture each child’s talents, values and character.',
  },
  {
    icon: Compass,
    title: 'Our Values',
    text: 'Respect, honesty, discipline, hard work and kindness — practised daily by students and staff alike.',
  },
]

export default function About() {
  useSeo({
    title: 'About Us',
    description: `About New National High School, Boisar (W), Palghar — established in ${school.established}. Our philosophy, vision, values and the principal’s message.`,
    path: '/about',
  })

  const facts = [
    { k: 'Established', v: String(school.established) },
    { k: 'Medium', v: school.medium },
    { k: 'Classes', v: school.classes },
    { k: 'Board', v: school.affiliation },
    { k: 'Type', v: school.schoolType },
    { k: 'Location', v: 'Boisar (W), Palghar' },
    { k: 'UDISE Code', v: school.udise },
    { k: 'In Marathi', v: school.marathiName },
  ].filter((f) => !isPlaceholder(f.v))

  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow="About the School"
        title="Rooted in Boisar. Committed to every child."
        intro={`Since ${school.established}, New National High School has helped generations of local children build strong foundations for life.`}
        image={media.aboutSecondary}
      />

      <AboutIntro showButton={false} />

      {/* Crest story + at-a-glance facts */}
      <section className="section bg-sand" aria-labelledby="glance-title">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative" data-reveal="zoom">
            <div className="absolute inset-[20%] rounded-full bg-bronze/25 blur-3xl" aria-hidden="true" />
            <Crest3D size={280} />
            <p className="mt-6 text-center text-[0.75rem] text-muted">Hover to pause · the crest turns to reveal our motto</p>
          </div>
          <div>
            <SectionHeading
              id="glance-title"
              eyebrow="Our Crest"
              title="The future begins here"
              intro="Our crest brings together a shield for protection and strength, an open book for knowledge, and four colours that stand for the energy, warmth and promise of young learners."
            />
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-3" data-reveal>
              {facts.map((f) => (
                <div key={f.k} className="bg-ivory p-5">
                  <dt className="text-[0.68rem] font-bold tracking-[0.2em] text-bronze-deep uppercase">{f.k}</dt>
                  <dd className="mt-1.5 font-serif text-[1.1rem] text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="vision-title">
        <div className="container-x">
          <SectionHeading id="vision-title" align="center" eyebrow="What Guides Us" title="Vision, mission & values" />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="rounded-2xl border border-stone bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(28_29_33/0.4)]"
                data-reveal
                style={{ '--reveal-delay': `${i * 90}ms` }}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-crimson/10 text-crimson">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[1.5rem]">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SaraswatiVandana />
      <ClassroomVideo />
      <Leadership />
      <PrincipalMessage />
      <WhyChoose />
      <AdmissionCTA />
    </>
  )
}
