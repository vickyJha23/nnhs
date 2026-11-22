import { ArrowUp, BookOpenCheck, GraduationCap, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { useScrolled, useScrollProgress } from '../../hooks/useScroll'
import { telHref } from '../../utils/content'
import { whatsappLink } from '../../utils/whatsapp'
import { useEnquiry } from '../enquiry/enquiry-actions'

/** Thin bronze reading-progress line at the very top of the viewport. */
export function ScrollProgress() {
  const p = useScrollProgress()
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5" aria-hidden="true">
      <div className="h-full origin-left bg-bronze" style={{ transform: `scaleX(${p})` }} />
    </div>
  )
}

/** Fixed bottom action bar — mobile & tablet only. */
export function MobileActionBar() {
  const tel = telHref()
  const { openEnquiry } = useEnquiry()
  const wa = whatsappLink()
  const item = 'flex min-h-[60px] flex-1 flex-col items-center justify-center gap-1 py-2 text-[0.66rem] font-bold tracking-[0.08em] uppercase transition-colors'
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-ivory/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-20px_rgb(0_0_0/0.4)] backdrop-blur-md lg:hidden"
    >
      <div className="flex">
        {tel && (
          <a href={tel} className={`${item} text-ink active:bg-sand`}>
            <Phone size={19} aria-hidden="true" />
            Call
          </a>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`${item} border-l border-stone text-[#1f8f4e] active:bg-sand`}>
            <WhatsAppIcon size={19} />
            WhatsApp
          </a>
        )}
        <Link to="/student-zone" className={`${item} border-r border-stone text-ink active:bg-sand`}>
          <BookOpenCheck size={19} aria-hidden="true" />
          Students
        </Link>
        <button type="button" onClick={openEnquiry} className={`${item} bg-crimson text-white active:bg-crimson-deep`}>
          <GraduationCap size={19} aria-hidden="true" />
          Admission
        </button>
      </div>
    </nav>
  )
}

/** Desktop floating WhatsApp + back-to-top. */
export function FloatingButtons() {
  const show = useScrolled(600)
  const wa = whatsappLink()
  return (
    <div className="fixed right-4 bottom-24 z-40 flex flex-col items-end gap-3 lg:right-6 lg:bottom-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone bg-white text-ink shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-ink ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        tabIndex={show ? 0 : -1}
      >
        <ArrowUp size={18} />
      </button>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative isolate hidden h-14 items-center gap-0 rounded-full bg-[#1f8f4e] pr-4 pl-4 text-white shadow-[0_12px_30px_-10px_rgb(31_143_78/0.7)] transition-all duration-500 ease-out-soft hover:gap-2.5 hover:pr-5 lg:inline-flex"
        >
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-full text-[#1f8f4e]" aria-hidden="true" />
          <WhatsAppIcon size={24} />
          <span className="max-w-0 overflow-hidden text-[0.8rem] font-bold whitespace-nowrap transition-all duration-500 group-hover:max-w-40">
            Chat with us
          </span>
        </a>
      )}
    </div>
  )
}
