import Hero from '../components/sections/Hero'
import NoticeBoard from '../components/sections/NoticeBoard'
import PrincipalMessage from '../components/sections/PrincipalMessage'
import AboutIntro from '../components/sections/AboutIntro'
import { media } from '../data/media'
import AcademicsPreview from '../components/sections/AcademicsPreview'
import PhotoMarquee from '../components/sections/PhotoMarquee'
import NewsSection from '../components/sections/NewsSection'
import AdmissionCTA from '../components/sections/AdmissionCTA'
import { useSeo } from '../hooks/useSeo'

export default function Home() {
  useSeo({
    description:
      'New National High School, Boisar (W), Palghar — an English-medium school since 2009 at Ramchandra Nagar, Ganesh Nagar. A trusted school near Boisar for strong academics, values and all-round development. Enquire for admission.',
    path: '/',
  })

  return (
    <>
      <Hero />
      <AboutIntro image={media.aboutSecondary} imageRatio="4/3" />
      <PrincipalMessage />
      <NoticeBoard />
      <AcademicsPreview />
      <PhotoMarquee />
      <NewsSection />
      <AdmissionCTA tone="dark" />
    </>
  )
}
