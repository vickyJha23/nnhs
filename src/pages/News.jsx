import PageHero from '../components/ui/PageHero'
import NewsSection from '../components/sections/NewsSection'
import { useSeo } from '../hooks/useSeo'
import { media } from '../data/media'

export default function News() {
  useSeo({
    title: 'News & Events',
    description: 'Latest news, events, announcements and achievements from New National High School, Boisar (W), Palghar.',
    path: '/news',
  })
  return (
    <>
      <PageHero breadcrumb="News & Events" eyebrow="News & Events" title="What’s happening at school" intro="Announcements, events and updates for parents and students." image={media.news} />
      <NewsSection limit={50} showButton={false} showHeading={false} hidePlaceholders={false} />
    </>
  )
}
