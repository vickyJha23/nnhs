import PageHero from '../components/ui/PageHero'
import GalleryGrid from '../components/gallery/GalleryGrid'
import SocialLinks from '../components/ui/SocialLinks'
import { getGallery } from '../services/contentService'
import { useSeo } from '../hooks/useSeo'
import { media } from '../data/media'
import VideoReels from '../components/sections/VideoReels'
import AdmissionCTA from '../components/sections/AdmissionCTA'

export default function Gallery() {
  useSeo({
    title: 'Gallery',
    description: 'Photo gallery of New National High School, Boisar (W) — campus, classrooms, sports, events, celebrations and student activities.',
    path: '/gallery',
  })
  return (
    <>
      <PageHero breadcrumb="Gallery" eyebrow="Gallery" title="Snapshots of school life" intro="Campus, classrooms, celebrations and the everyday moments in between." image={media.gallery}>
        <SocialLinks className="mt-8" />
      </PageHero>
      <section className="section" aria-label="Photo gallery">
        <div className="container-x">
          <GalleryGrid items={getGallery()} />
        </div>
      </section>
      <VideoReels />
      <AdmissionCTA />
    </>
  )
}
