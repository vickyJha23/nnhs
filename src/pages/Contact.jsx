import { ArrowRight } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import TileBar from '../components/ui/TileBar'
import ContactForm from '../components/forms/ContactForm'
import LocationSection from '../components/sections/LocationSection'
import { media } from '../data/media'
import { useSeo } from '../hooks/useSeo'

export default function Contact() {
  useSeo({
    title: 'Contact Us',
    description: 'Contact New National High School, Ramchandra Nagar, Ganesh Nagar, Boisar (W), Palghar 401501 — phone, WhatsApp, office hours, directions and enquiry form.',
    path: '/contact',
  })
  return (
    <>
      <PageHero breadcrumb="Contact" eyebrow="Contact Us" title="We’d love to hear from you" intro="Call, message us on WhatsApp, or send a note below — we’ll respond as soon as we can." image={media.contact} />

      <section className="section" aria-labelledby="write-title">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="write-title" eyebrow="Write to Us" title="Send us a message" intro="Your message opens in WhatsApp, ready to send directly to the school office." />
            <div className="mt-10 rounded-2xl bg-ink p-8 text-white" data-reveal>
              <TileBar />
              <h3 className="mt-5 text-[1.5rem] text-white">Looking for admission?</h3>
              <p className="mt-2 text-white/70">Use our dedicated admission enquiry form so we have everything we need to help.</p>
              <Button to="/admissions#enquire" variant="bronze" className="mt-6" iconRight={ArrowRight}>
                Admission Enquiry
              </Button>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-stone bg-white p-5 shadow-[0_40px_80px_-50px_rgb(28_29_33/0.5)] sm:p-10" data-reveal>
            <ContactForm />
          </div>
        </div>
      </section>

      <div className="bg-sand">
        <LocationSection />
      </div>
    </>
  )
}
