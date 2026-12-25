import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import TileBar from '../ui/TileBar'
import { useEnquiry } from '../enquiry/enquiry-actions'
import { heroPhoto } from '../../data/media'
import { school } from '../../data/schoolData'

/** Hero: the school's group photo in full, clear of any overlay, with the headline below it. */
export default function Hero() {
  const { openEnquiry } = useEnquiry()

  return (
    <section className="bg-ink pt-[84px] text-white lg:pt-[124px]" aria-label="New National High School highlights">
      <img
        src={heroPhoto.src}
        srcSet={heroPhoto.srcSet}
        sizes="100vw"
        width={1600}
        height={720}
        alt={heroPhoto.alt}
        fetchPriority="high"
        decoding="async"
        className="mx-auto block h-auto w-full max-w-[1600px]"
      />
      <div className="container-x py-12 md:py-16">
        <div className="max-w-3xl">
            <div className="hero-fade flex flex-wrap items-center gap-4">
              <TileBar />
              {school.admissionsOpen && (
                <span className="rounded-full border border-bronze-light/50 bg-ink/40 px-3.5 py-1 text-[0.7rem] font-bold tracking-[0.2em] text-bronze-light uppercase backdrop-blur">
                  Admissions Open · {school.academicYear}
                </span>
              )}
            </div>
            <h1 className="mt-6 text-[2.7rem] leading-[1.04] font-semibold text-white sm:text-[3.8rem] lg:text-[4.8rem]">
              <span className="sr-only">New National High School — </span>
              <span className="hero-fade block [animation-delay:150ms]">Shaping Young Minds for a</span>
              <span className="hero-fade block font-medium text-bronze-light italic [animation-delay:350ms]">Better Tomorrow</span>
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/85 [animation-delay:700ms] md:text-[1.2rem]">
              An English-medium school in Boisar (W) where knowledge, character, creativity and confidence grow together — since {school.established}.
            </p>
            <div className="hero-fade mt-9 flex flex-col gap-3 [animation-delay:850ms] sm:flex-row sm:gap-4">
              <Button onClick={openEnquiry} size="lg" iconRight={ArrowRight} className="btn-shine">
                Admission Enquiry
              </Button>
              <Button to="/about" size="lg" variant="outline-light">
                Explore Our School
              </Button>
            </div>
        </div>
      </div>
    </section>
  )
}
