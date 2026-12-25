import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import AboutIntro from '../components/sections/AboutIntro'
import StatsBand from '../components/sections/StatsBand'
import PrincipalMessage from '../components/sections/PrincipalMessage'
import { media } from '../data/media'
import WhyChoose from '../components/sections/WhyChoose'
import AcademicsPreview from '../components/sections/AcademicsPreview'
import FacilitiesPreview from '../components/sections/FacilitiesPreview'
import PhotoMarquee from '../components/sections/PhotoMarquee'
import NewsSection from '../components/sections/NewsSection'
import Testimonials from '../components/sections/Testimonials'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import LocationSection from '../components/sections/LocationSection'
import VideoReels from '../components/sections/VideoReels'
import LearningJourney from '../components/sections/LearningJourney'
import HomeFAQ from '../components/sections/HomeFAQ'
import PapersBand from '../components/sections/PapersBand'
import { useSeo } from '../hooks/useSeo'

/**
 * Home flow (conversion-ordered):
 * Hero slider → Values → About → Numbers → Programmes → Why us → Principal →
 * Facilities → Student life → Gallery → News → Testimonials → Admission CTA → Visit
 */
export default function Home() {
  useSeo({
    description:
      'New National High School, Boisar (W), Palghar — an English-medium school since 2009 at Ramchandra Nagar, Ganesh Nagar. A trusted school near Boisar for strong academics, values and all-round development. Enquire for admission.',
    path: '/',
  })

  return (
    <>
      <Hero />
      <TrustBar />
      <AboutIntro image={media.aboutSecondary} imageRatio="4/3" />
      <StatsBand />
      <AcademicsPreview />
      <LearningJourney />
      <WhyChoose />
      <PrincipalMessage />
      <FacilitiesPreview />
      <VideoReels />
      <PapersBand />
      <PhotoMarquee />
      <NewsSection />
      <Testimonials />
      <HomeFAQ />
      <AdmissionCTA tone="dark" />
      <LocationSection />
    </>
  )
}
