import { school } from '../data/schoolData'

/** True for unfilled values such as "[ADD SCHOOL EMAIL]" or empty strings. */
export const isPlaceholder = (value) => !value || /^\s*\[.*\]\s*$/.test(String(value))

/** Contains a placeholder token anywhere in the string. */
export const hasPlaceholder = (value) => /\[[A-Z][^\]]*\]/.test(String(value ?? ''))

export const telHref = () => (isPlaceholder(school.contact.phoneDial) ? null : `tel:${school.contact.phoneDial}`)

export const mailHref = () => (isPlaceholder(school.contact.email) ? null : `mailto:${school.contact.email}`)

export const directionsHref = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${school.geo.lat},${school.geo.lng}`

export const mapEmbedSrc = () =>
  `https://maps.google.com/maps?q=${school.geo.lat},${school.geo.lng}&z=16&output=embed`

export const formatDate = (iso) => {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}
