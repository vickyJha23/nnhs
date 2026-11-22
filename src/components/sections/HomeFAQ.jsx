import { useState } from 'react'
import { Plus } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { useEnquiry } from '../enquiry/enquiry-actions'
import { admissionFaqs } from '../../data/admissionsData'
import { hasPlaceholder } from '../../utils/content'

/** Animated accordion of frequently asked questions. */
export default function HomeFAQ() {
  const items = admissionFaqs.filter((f) => !hasPlaceholder(f.a))
  const [open, setOpen] = useState(0)
  const { openEnquiry } = useEnquiry()
  return (
    <section className="section bg-sand" aria-labelledby="faq-home-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-home-title" eyebrow="FAQs" title="Questions parents ask us" intro="Can’t find your answer? Our office is happy to help — call, WhatsApp or send an enquiry." />
          <div className="mt-8" data-reveal>
            <Button onClick={openEnquiry} variant="dark">
              Ask a Question
            </Button>
          </div>
        </div>
        <ul className="space-y-3" data-reveal>
          {items.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className={`overflow-hidden rounded-2xl border bg-white transition-all duration-500 ${isOpen ? 'border-ink/20 shadow-[0_25px_50px_-35px_rgb(11_31_58/0.6)]' : 'border-stone'}`}>
                <h3>
                  <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-serif text-[1.12rem] text-ink">
                    {f.q}
                    <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${isOpen ? 'rotate-45 bg-crimson text-white' : 'bg-sand text-ink'}`}>
                      <Plus size={18} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div className={`grid transition-all duration-500 ease-out-soft ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden px-6 text-[0.95rem] leading-relaxed text-muted">
                    <span className="block pb-6">{f.a}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
