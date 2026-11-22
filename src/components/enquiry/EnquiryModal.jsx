import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Phone, Send, X } from 'lucide-react'
import Button from '../ui/Button'
import TileBar from '../ui/TileBar'
import SmartImage from '../ui/SmartImage'
import { Crest } from '../ui/Logo'
import FormField from '../forms/FormField'
import FormSuccess from '../forms/FormSuccess'
import { PHONE_RE, useEnquiryForm } from '../forms/useEnquiryForm'
import { classOptions } from '../../data/admissionsData'
import { media } from '../../data/media'
import { school } from '../../data/schoolData'
import { telHref } from '../../utils/content'

const initial = { parentName: '', studentName: '', applyingFor: '', phone: '', message: '' }
const validate = (v) => ({
  parentName: v.parentName.trim().length < 2 ? 'Please enter your name.' : undefined,
  studentName: v.studentName.trim().length < 2 ? 'Please enter the student’s name.' : undefined,
  applyingFor: !v.applyingFor ? 'Please choose a class.' : undefined,
  phone: !PHONE_RE.test(v.phone.trim()) ? 'Enter a valid 10-digit mobile number.' : undefined,
})

const perks = ['Reply from the school office on WhatsApp', 'Guidance on classes & admission steps', 'Arrange a campus visit at your convenience']

/** Admission enquiry pop-up. Submits to WhatsApp via the shared enquiry service. */
export default function EnquiryModal({ onClose }) {
  const dialogRef = useRef(null)
  const { status, result, onSubmit, reset, field } = useEnquiryForm({ type: 'quick', initial, validate })
  const tel = telHref()

  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector('input, select, button')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea')
        if (!nodes?.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <div className="animate-fade-in absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="animate-modal-in relative grid max-h-[92svh] w-full max-w-4xl overflow-hidden rounded-t-3xl bg-white shadow-[0_40px_120px_-30px_rgb(0_0_0/0.6)] sm:rounded-3xl md:grid-cols-[0.9fr_1.1fr]"
      >
        {/* Left visual panel */}
        <div className="relative hidden overflow-hidden bg-ink md:block">
          <SmartImage image={media.admissions} fill sizes="400px" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-between p-8 text-white">
            <Crest width={64} />
            <div>
              <TileBar />
              <p className="mt-5 text-[0.7rem] font-bold tracking-[0.22em] text-bronze-light uppercase">
                {school.admissionsOpen ? `Admissions Open · ${school.academicYear}` : 'Admission Enquiry'}
              </p>
              <p className="mt-2 font-serif text-[1.9rem] leading-tight">Give your child the right start.</p>
              <ul className="mt-6 space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[0.88rem] text-white/80">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-bronze-light" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="overflow-y-auto p-6 sm:p-9">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sand text-ink transition-all hover:rotate-90 hover:bg-ink hover:text-white"
            aria-label="Close enquiry form"
          >
            <X size={20} />
          </button>

          {status === 'success' ? (
            <FormSuccess title="Enquiry ready to send" result={result} onReset={reset} />
          ) : (
            <>
              <p className="eyebrow">New National High School</p>
              <h2 id="enquiry-modal-title" className="mt-3 pr-10 text-[1.75rem] leading-tight sm:text-[2rem]">
                Admission Enquiry
              </h2>
              <p className="mt-2 text-[0.92rem] text-muted">
                {school.classes} · {school.medium}. Share a few details — it opens in WhatsApp, ready to send.
              </p>
              <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
                <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <FormField label="Parent Name" required autoComplete="name" {...field('parentName')} />
                <FormField label="Mobile Number" type="tel" inputMode="tel" required autoComplete="tel" placeholder="98765 43210" {...field('phone')} />
                <FormField label="Student Name" required autoComplete="off" {...field('studentName')} />
                <FormField label="Class Applying For" as="select" options={classOptions} required {...field('applyingFor')} />
                <FormField label="Message" as="textarea" rows={2} className="sm:col-span-2" placeholder="Any question for us?" {...field('message')} />
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" icon={Send} className="btn-shine w-full">
                    Send Enquiry on WhatsApp
                  </Button>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.8rem] text-muted">
                    <Link to="/admissions#enquire" onClick={onClose} className="font-semibold text-ink underline-offset-4 hover:underline">
                      Detailed admission form →
                    </Link>
                    {tel && (
                      <a href={tel} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-crimson">
                        <Phone size={14} aria-hidden="true" /> {school.contact.phoneDisplay}
                      </a>
                    )}
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
