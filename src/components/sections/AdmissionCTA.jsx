import { ArrowRight, Download, Phone } from 'lucide-react'
import Button from '../ui/Button'
import TileBar from '../ui/TileBar'
import { Crest } from '../ui/Logo'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { useEnquiry } from '../enquiry/enquiry-actions'
import { school } from '../../data/schoolData'
import { telHref } from '../../utils/content'
import { whatsappLink } from '../../utils/whatsapp'

/**
 * Formal admissions band.
 *  tone="light" (default): ivory & gold — use when the next block is the navy footer.
 *  tone="dark": navy & gold — use between light sections.
 */
export default function AdmissionCTA({ tone = 'light' }) {
  const tel = telHref()
  const wa = whatsappLink(`Hello, I would like to know about admissions at ${school.name}.`)
  const { openEnquiry } = useEnquiry()
  const dark = tone === 'dark'

  return (
    <section
      className={`relative isolate overflow-hidden border-y ${dark ? 'border-bronze/30 bg-crest-pattern text-white' : 'border-bronze/25 bg-[linear-gradient(135deg,#fbf7ee_0%,#f4ecda_100%)] text-ink'}`}
      aria-labelledby="cta-title"
    >
      {/* Gold hairlines + crest watermark */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bronze to-transparent" aria-hidden="true" />
      <div className={`pointer-events-none absolute top-1/2 -right-16 -z-10 -translate-y-1/2 ${dark ? 'opacity-[0.07]' : 'opacity-[0.08]'}`} aria-hidden="true">
        <Crest width={420} />
      </div>

      <div className="container-x grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr]">
        <div data-reveal>
          <TileBar />
          <p className={`mt-6 text-[0.75rem] font-bold tracking-[0.25em] uppercase ${dark ? 'text-bronze-light' : 'text-bronze-deep'}`}>
            {school.admissionsOpen ? `Admissions Open · ${school.academicYear}` : 'Admissions'}
          </p>
          <h2 id="cta-title" className={`mt-3 text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.8rem] ${dark ? 'text-white' : 'text-ink'}`}>
            Begin your child’s journey with us
          </h2>
          <p className={`mt-4 max-w-xl text-[1.02rem] leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>
            Nursery to Class 10 · English Medium · Maharashtra State Board. Our office will guide you through classes, the admission process and a campus visit.
          </p>
        </div>
        <div className="flex flex-col gap-3" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <Button onClick={openEnquiry} variant={dark ? 'bronze' : 'dark'} size="lg" iconRight={ArrowRight}>
            Admission Enquiry
          </Button>
          <div className="grid gap-3 sm:grid-cols-2">
            {wa && (
              <Button href={wa} variant={dark ? 'outline-light' : 'outline'} icon={WhatsAppIcon}>
                WhatsApp
              </Button>
            )}
            {tel && (
              <Button href={tel} variant={dark ? 'outline-light' : 'outline'} icon={Phone}>
                Call School
              </Button>
            )}
          </div>
          {school.prospectusUrl && (
            <Button href={school.prospectusUrl} variant={dark ? 'outline-light' : 'outline'} icon={Download} download external={false}>
              Download Prospectus
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
