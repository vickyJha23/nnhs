import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import TileBar from '../ui/TileBar'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { mainNav } from '../../data/navigationData'
import { school } from '../../data/schoolData'
import { useScrolled } from '../../hooks/useScroll'
import { isPlaceholder, mailHref, telHref } from '../../utils/content'
import { whatsappLink } from '../../utils/whatsapp'
import { useEnquiry } from '../enquiry/enquiry-actions'

function TopBar() {
  const tel = telHref()
  const mail = mailHref()
  return (
    <div className="hidden border-b border-white/10 bg-ink text-[0.78rem] text-white/75 md:block">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="shrink-0 rounded-full bg-crimson px-2.5 py-0.5 text-[0.62rem] font-bold tracking-[0.15em] text-white uppercase">
            {school.admissionsOpen ? 'Admissions Open' : 'Admissions'}
          </span>
          <p className="truncate">
            {school.admissionsOpen ? `Admissions open for ${school.academicYear}` : 'Admission enquiries welcome'} · {school.classes} · {school.medium} ·{' '}
            <NavLink to="/admissions" className="font-semibold text-bronze-light underline-offset-4 hover:underline">
              Know more
            </NavLink>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-6">
          {tel && (
            <a href={tel} className="flex items-center gap-2 transition-colors hover:text-white">
              <Phone size={13} aria-hidden="true" /> {school.contact.phoneDisplay}
            </a>
          )}
          {mail && (
            <a href={mail} className="flex items-center gap-2 transition-colors hover:text-white">
              <Mail size={13} aria-hidden="true" /> {school.contact.email}
            </a>
          )}

        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const panelRef = useRef(null)
  const toggleRef = useRef(null)
  const { openEnquiry, openPoster } = useEnquiry()

  // Close the menu on navigation
  useEffect(() => setOpen(false), [pathname])

  // Lock scroll, close on Escape, keep focus inside the panel
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    panel?.querySelector('a, button')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && panel) {
        const items = panel.querySelectorAll('a[href], button:not([disabled])')
        const first = items[0]
        const last = items[items.length - 1]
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
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled
  const tel = telHref()
  const wa = whatsappLink()

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-all duration-500 ease-out-soft ${solid ? 'max-h-0 overflow-hidden' : 'max-h-10'}`}>
        <TopBar />
      </div>

      <div
        className={`transition-all duration-500 ease-out-soft ${
          solid
            ? 'border-b border-stone/70 bg-white/95 shadow-[0_8px_30px_-18px_rgb(0_0_0/0.35)] backdrop-blur-md'
            : 'border-b border-white/10 bg-gradient-to-b from-ink/70 to-transparent'
        }`}
      >
        <nav className={`container-x flex items-center justify-between gap-4 transition-all duration-500 ${solid ? 'h-[72px]' : 'h-[84px]'}`} aria-label="Main">
          <Logo light={!solid} compact={solid} />

          <ul className="hidden items-center gap-0.5 xl:flex">
            {mainNav
              .filter((item) => item.to !== '/')
              .map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `relative block px-2.5 py-2 text-[0.82rem] font-semibold transition-colors after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                        isActive ? 'after:scale-x-100' : ''
                      } ${solid ? (isActive ? 'text-crimson' : 'text-ink hover:text-crimson') : isActive ? 'text-bronze-light' : 'text-white/90 hover:text-white'}`
                    }
                  >
                    {item.short ?? item.label}
                  </NavLink>
                </li>
              ))}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button onClick={openEnquiry} size="sm" iconRight={ArrowRight} className="btn-shine">
                Enquire Now
              </Button>
            </span>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden ${
                solid ? 'text-ink hover:bg-sand' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile / tablet menu */}
      <div
        className={`fixed inset-0 z-50 xl:hidden ${open ? 'visible' : 'invisible'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-ivory shadow-2xl transition-transform duration-500 ease-out-soft ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-stone px-5 py-4">
            <TileBar />
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                toggleRef.current?.focus()
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-sand"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <ul className="flex-1 px-5 py-4">
            {mainNav.map((item, i) => (
              <li key={item.to} className="border-b border-stone/70 last:border-0">
                <NavLink
                  to={item.to}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 font-serif text-[1.3rem] transition-colors ${isActive ? 'text-crimson' : 'text-ink hover:text-crimson'}`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[0.7rem] font-bold tracking-widest text-muted">{String(i + 1).padStart(2, '0')}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="space-y-3 border-t border-stone bg-sand/60 p-5">
            {school.admissionsOpen && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  openPoster()
                }}
                tabIndex={open ? 0 : -1}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-bronze/40 bg-white py-3 text-[0.78rem] font-bold tracking-[0.12em] text-bronze-deep uppercase"
              >
                ✦ Admissions Open {school.academicYear}
              </button>
            )}
            <Button
              onClick={() => {
                setOpen(false)
                openEnquiry()
              }}
              className="w-full"
              iconRight={ArrowRight}
              tabIndex={open ? 0 : -1}
            >
              Admission Enquiry
            </Button>
            <div className="grid grid-cols-2 gap-3">
              {tel && (
                <Button href={tel} variant="outline" size="sm" icon={Phone} tabIndex={open ? 0 : -1}>
                  Call
                </Button>
              )}
              {wa && (
                <Button href={wa} variant="whatsapp" size="sm" icon={WhatsAppIcon} tabIndex={open ? 0 : -1}>
                  WhatsApp
                </Button>
              )}
            </div>
            {!isPlaceholder(school.contact.email) && <p className="pt-1 text-center text-[0.8rem] text-muted">{school.contact.email}</p>}
          </div>
        </div>
      </div>
    </header>
  )
}
