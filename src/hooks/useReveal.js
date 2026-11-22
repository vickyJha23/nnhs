import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Adds `.is-visible` to every [data-reveal] element as it scrolls into view.
 * One observer for the whole page — cheaper than one per component.
 */
export function useRevealObserver() {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.documentElement
    if (!('IntersectionObserver' in window)) return
    root.classList.add('js')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const observeAll = () =>
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => observer.observe(el))

    observeAll()
    // Lazy routes and filtered lists mount later — watch for new nodes.
    const mo = new MutationObserver(observeAll)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mo.disconnect()
    }
  }, [pathname])
}
