import { ArrowDown, FileText, Phone } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import TileBar from '../components/ui/TileBar'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import AdmissionForm from '../components/forms/AdmissionForm'
import { admissionFaqs, admissionSteps, requiredDocuments } from '../data/admissionsData'
import { media } from '../data/media'
import { school } from '../data/schoolData'
import { useSeo } from '../hooks/useSeo'
import { telHref } from '../utils/content'
import { whatsappLink } from '../utils/whatsapp'

export default function Admissions() {
  useSeo({
    title: 'Admissions',
    description: `Admissions at New National High School, Boisar (W), Palghar — ${school.classes}. Admission process, documents and enquiry form. Enquire on WhatsApp or call the school.`,
    path: '/admissions',
  })
  const tel = telHref()
  const wa = whatsappLink(`Hello, I would like to know about admissions at ${school.name}.`)

  return (
    <>
      <PageHero
        breadcrumb="Admissions"
        eyebrow={school.admissionsOpen ? `Admissions Open · ${school.academicYear}` : 'Admissions'}
        title={school.admissionsOpen ? 'Admissions Open' : 'Begin Your Child’s Journey With Us'}
        intro={`We welcome enquiries for ${school.classes}. Share a few details and our office will guide you through the next steps.`}
        image={media.admissions}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="#enquire" size="lg" iconRight={ArrowDown} external={false}>
            Enquire Now
          </Button>
          {wa && (
            <Button href={wa} size="lg" variant="outline-light" icon={WhatsAppIcon}>
              WhatsApp Us
            </Button>
          )}
        </div>
      </PageHero>

      {/* Process */}
      <section className="section" aria-labelledby="process-title">
        <div className="container-x">
          <SectionHeading id="process-title" eyebrow="Admission Process" title="Five simple steps" intro="A typical admission journey — the school office will confirm the details for your child’s class." />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-stone md:block" aria-hidden="true" />
            {admissionSteps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 md:block md:text-center" data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
                <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-stone bg-ivory font-serif text-[1.2rem] text-crimson md:mx-auto">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[1.3rem] md:mt-5">{s.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Form */}
      <section id="enquire" className="section bg-sand" aria-labelledby="enquire-title">
        <div className="container-x grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="enquire-title"
              eyebrow="Admission Enquiry"
              title="Request admission information"
              intro="Fill in the form and it opens in WhatsApp as a complete, ready-to-send message to the school office — no app download or login needed."
            />
            <div className="mt-8 space-y-3" data-reveal>
              {tel && (
                <a href={tel} className="flex items-center gap-4 rounded-xl border border-stone bg-white p-4 transition-colors hover:border-ink">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-crimson/10 text-crimson">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.72rem] font-bold tracking-[0.15em] text-muted uppercase">Prefer to talk?</span>
                    <span className="block font-semibold text-ink">{school.contact.phoneDisplay}</span>
                  </span>
                </a>
              )}
              {school.prospectusUrl && (
                <a href={school.prospectusUrl} download className="flex items-center gap-4 rounded-xl border border-stone bg-white p-4 transition-colors hover:border-ink">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bronze/15 text-bronze-deep">
                    <FileText size={20} aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-ink">Download Prospectus</span>
                </a>
              )}
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-stone bg-white p-5 shadow-[0_40px_80px_-50px_rgb(28_29_33/0.5)] sm:p-10" data-reveal>
            <TileBar className="mb-8" />
            <AdmissionForm />
          </div>
        </div>
      </section>

      {/* Documents + FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Checklist" title="Documents usually required" as="h2" />
            <ul className="mt-8 space-y-3" data-reveal>
              {requiredDocuments.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-xl border border-stone bg-white px-5 py-4 text-[0.95rem] text-ink">
                  <FileText size={18} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading id="faq-title" eyebrow="FAQs" title="Questions parents ask" />
            <div className="mt-8 divide-y divide-stone border-y border-stone" data-reveal>
              {admissionFaqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-[1.15rem] text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                      <span className="absolute top-1/2 left-0 h-px w-4 bg-ink" />
                      <span className="absolute top-0 left-1/2 h-4 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
