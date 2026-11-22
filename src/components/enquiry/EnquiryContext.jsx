import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { school } from '../../data/schoolData'
import { ENQUIRY_EVENT, EnquiryCtx } from './enquiry-actions'

const EnquiryModal = lazy(() => import('./EnquiryModal'))
const AdmissionPoster = lazy(() => import('./AdmissionPoster'))

/** Seconds after each page load before the "Admissions Open" poster appears. 0 = never. */
const POSTER_AFTER_SECONDS = 15
const KEY = 'nnhs-admission-poster-seen'

const store = {
  seen: () => {
    try {
      return sessionStorage.getItem(KEY) === '1'
    } catch {
      return false
    }
  },
  mark: () => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage unavailable */
    }
  },
}

export function EnquiryProvider({ children }) {
  const [modal, setModal] = useState(null) // null | 'form' | 'poster'

  const openEnquiry = useCallback(() => setModal('form'), [])
  const openPoster = useCallback(() => {
    store.mark()
    setModal('poster')
  }, [])
  const close = useCallback(() => setModal(null), [])

  // Fallback channel: buttons can always open the form/poster via a window event.
  useEffect(() => {
    const onOpen = (e) => (e.detail === 'poster' ? openPoster() : openEnquiry())
    window.addEventListener(ENQUIRY_EVENT, onOpen)
    return () => window.removeEventListener(ENQUIRY_EVENT, onOpen)
  }, [openEnquiry, openPoster])

  // Shows the poster POSTER_AFTER_SECONDS after every page load (open/refresh).
  // Navigating between pages inside the site does not restart the timer.
  useEffect(() => {
    if (!POSTER_AFTER_SECONDS || !school.admissionsOpen) return
    const t = setTimeout(() => setModal((m) => m ?? 'poster'), POSTER_AFTER_SECONDS * 1000)
    return () => clearTimeout(t)
  }, [])

  return (
    <EnquiryCtx.Provider value={{ openEnquiry, openPoster }}>
      {children}
      {/* Always-available side tab to reopen the admissions poster */}
      {school.admissionsOpen && modal !== 'poster' && (
        <button
          type="button"
          onClick={openPoster}
          className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 rounded-l-xl bg-ink px-2.5 py-5 text-[0.7rem] font-bold tracking-[0.18em] whitespace-nowrap text-bronze-light uppercase shadow-[-8px_0_24px_-8px_rgb(0_0_0/0.4)] ring-1 ring-bronze/40 transition-colors [writing-mode:vertical-rl] hover:bg-crimson hover:text-white md:block"
          aria-label={`Admissions open ${school.academicYear} — view details`}
        >
          Admissions {school.academicYear}
        </button>
      )}
      <Suspense fallback={null}>
        {modal === 'form' && <EnquiryModal onClose={close} />}
        {modal === 'poster' && <AdmissionPoster onClose={close} onEnquire={openEnquiry} />}
      </Suspense>
    </EnquiryCtx.Provider>
  )
}

