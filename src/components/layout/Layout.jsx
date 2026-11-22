import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { FloatingButtons, MobileActionBar, ScrollProgress } from './FloatingActions'
import { Crest } from '../ui/Logo'
import Preloader from './Preloader'
import { EnquiryProvider } from '../enquiry/EnquiryContext'
import { useRevealObserver } from '../../hooks/useReveal'

/** Scroll to top on navigation, or to the #hash target if present. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait for lazy page content to mount
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <Crest width={64} className="animate-pulse" />
        <span className="sr-only">Loading…</span>
      </div>
    </div>
  )
}

export default function Layout() {
  useRevealObserver()
  const { pathname } = useLocation()
  return (
    <EnquiryProvider>
      <Preloader />
      <a
        href="#main"
        className="fixed top-3 left-3 z-[70] -translate-y-20 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="min-h-screen" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <div className="pb-[68px] lg:pb-0 bg-ink">
        <Footer />
      </div>
      <FloatingButtons />
      <MobileActionBar />
    </EnquiryProvider>
  )
}
