import { useEffect, useRef } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { telHref } from '../../utils/content'
import { school } from '../../data/schoolData'

/**
 * Shown after submit. WhatsApp has opened with the message pre-filled; the
 * parent only needs to press Send. A manual button covers blocked pop-ups.
 */
export default function FormSuccess({ title = 'Thank you!', result, onReset }) {
  const ref = useRef(null)
  useEffect(() => ref.current?.focus(), [])
  const tel = telHref()

  return (
    <div ref={ref} tabIndex={-1} role="status" aria-live="polite" className="page-enter py-6 text-center outline-none">
      <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#1f8f4e]/10 text-[#1f8f4e]">
        <CheckCircle2 size={34} aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-[1.8rem] text-ink">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-[0.98rem] leading-relaxed text-muted">
        Your details are ready in WhatsApp as a complete message to {school.name}.{' '}
        <strong className="text-ink">Just tap Send in WhatsApp</strong> and our office will get back to you.
      </p>
      {result?.link ? (
        <div className="mt-8 flex flex-col items-center gap-3">
          <Button href={result.link} variant="whatsapp" size="lg" icon={WhatsAppIcon}>
            Open WhatsApp Again
          </Button>
          <p className="text-[0.8rem] text-muted">WhatsApp didn’t open? Use the button above.</p>
        </div>
      ) : (
        <p className="mt-6 text-[0.9rem] text-crimson">
          WhatsApp is not configured yet. {tel ? <a href={tel} className="underline">Please call the school.</a> : 'Please contact the school office.'}
        </p>
      )}
      <button type="button" onClick={onReset} className="mt-8 inline-flex items-center gap-2 text-[0.8rem] font-bold tracking-[0.1em] text-muted uppercase hover:text-ink">
        <RotateCcw size={14} aria-hidden="true" /> Send another enquiry
      </button>
    </div>
  )
}
