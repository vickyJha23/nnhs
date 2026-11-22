import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import SmartImage from '../components/ui/SmartImage'
import VideoReels from '../components/sections/VideoReels'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import { studentLife } from '../data/studentLifeData'
import { media } from '../data/media'
import { useSeo } from '../hooks/useSeo'

export default function StudentLife() {
  useSeo({
    title: 'Student Life',
    description: 'Student life at New National High School, Boisar (W) — sports, cultural activities, celebrations, competitions, field trips and creative activities.',
    path: '/student-life',
  })

  return (
    <>
      <PageHero
        breadcrumb="Student Life"
        eyebrow="Student Life"
        title="Where friendships form and talents shine"
        intro="School is where children learn who they are. Here’s a glimpse of the everyday moments that make New National special."
        image={media.studentLife}
      />

      <section className="section" aria-labelledby="life-grid-title">
        <div className="container-x">
          <SectionHeading id="life-grid-title" eyebrow="Beyond the Classroom" title="A full and joyful school life" />
          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {studentLife.map((s, i) => (
              <li key={s.key} className={`group ${i % 2 === 1 ? 'lg:mt-12' : ''}`} data-reveal style={{ '--reveal-delay': `${(i % 4) * 80}ms` }}>
                <div className="overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]">
                    <SmartImage image={s.image} ratio={i % 3 === 0 ? '3/4' : '4/5'} />
                  </div>
                </div>
                <p className="mt-4 text-[0.68rem] font-bold tracking-[0.2em] text-bronze-deep">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-[1.4rem]">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <VideoReels />

      <AdmissionCTA />
    </>
  )
}
