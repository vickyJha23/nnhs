import { useEffect } from 'react'
import { school } from '../data/schoolData'

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Per-page <title>, description, Open Graph and canonical tags. */
export function useSeo({ title, description, path = '' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${school.name}, Boisar (W)` : `${school.name} | Ramchandra Nagar, Boisar (W), Palghar`
    document.title = fullTitle
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }
    setMeta('property', 'og:title', fullTitle)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${window.location.origin}${path}`
    setMeta('property', 'og:url', canonical.href)
  }, [title, description, path])
}
