import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { mainNav } from '../../data/navigationData'

/** True when the current page is this item or one of its sub-pages. */
const inSection = (item, pathname) => (item.children ?? [item]).some((c) => c.to.split('#')[0] === pathname)

/** Desktop menu with drop-down sub-pages (opens on hover or keyboard focus). */
export function DesktopNav({ solid }) {
  const { pathname } = useLocation()
  return (
    <ul className="hidden items-center gap-1 xl:flex">
      {mainNav
        .filter((item) => item.to !== '/')
        .map((item) => {
          const active = inSection(item, pathname)
          return (
            <li key={item.label} className="group relative">
              <Link
                to={item.to}
                onClick={(e) => e.currentTarget.blur()}
                aria-current={active ? 'page' : undefined}
                aria-haspopup={item.children ? 'true' : undefined}
                className={`flex items-center gap-1 px-3 py-2 text-[0.85rem] font-semibold transition-colors ${
                  solid ? (active ? 'text-crimson' : 'text-ink hover:text-crimson') : active ? 'text-bronze-light' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {item.children && <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />}
              </Link>
              {item.children && (
                <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-72 overflow-hidden rounded-xl border border-stone bg-white p-2 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.35)]">
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} onClick={(e) => e.currentTarget.blur()} className="block rounded-lg px-4 py-2.5 transition-colors hover:bg-sand">
                          <span className="block text-[0.88rem] font-semibold text-ink">{c.label}</span>
                          <span className="block text-[0.75rem] text-muted">{c.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          )
        })}
    </ul>
  )
}

/** Phone and tablet menu: sections expand to show their sub-pages. */
export function MobileNav({ onNavigate }) {
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useState(null)
  const row = 'flex w-full items-center justify-between py-4 text-left font-serif text-[1.25rem] transition-colors'
  return (
    <ul className="flex-1 px-5 py-2">
      {mainNav.map((item) => {
        const active = inSection(item, pathname)
        const tone = active ? 'text-crimson' : 'text-ink hover:text-crimson'
        const isOpen = expanded === item.label
        return (
          <li key={item.label} className="border-b border-stone/70 last:border-0">
            {item.children ? (
              <>
                <button type="button" onClick={() => setExpanded(isOpen ? null : item.label)} aria-expanded={isOpen} className={`${row} ${tone}`}>
                  {item.label}
                  <ChevronDown size={18} className={`text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen && (
                  <ul className="mb-3 border-l-2 border-bronze/40 pl-4">
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} onClick={onNavigate} className="block py-2.5">
                          <span className="block text-[0.98rem] font-semibold text-ink">{c.label}</span>
                          <span className="block text-[0.78rem] text-muted">{c.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <Link to={item.to} onClick={onNavigate} className={`${row} ${tone}`}>
                {item.label}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
