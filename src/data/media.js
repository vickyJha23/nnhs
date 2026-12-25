/**
 * IMAGE REGISTRY
 * ─────────────────────────────────────────────────────────────────────────────
 * Photos in /public/images/school/ are the SCHOOL'S OWN images — taken from its
 * Google Maps listing (uploaded by the school) and frames from its official
 * YouTube channel (annual day, Independence Day, science exhibition, sports…).
 * For best quality, replace them over time with original high-resolution photos.
 *
 * To replace a photo:
 *   1. Export as .webp, ~1600–1920px wide (+ optional ~800px "-sm" version).
 *   2. Put it in /public/images/school/
 *   3. Change the name below: school('file-name', 'Alt text…')
 */

/** Responsive image from /public/images/school/ */
export const school = (name, alt, extra = {}) => ({
  src: `/images/school/${name}.webp`,
  srcSet: `/images/school/${name}-sm.webp 800w, /images/school/${name}.webp 1600w`,
  alt,
  ...extra,
})

/** Responsive image from /public/images/photos/ (licensed stock — replace when possible) */
export const photo = (name, alt, extra = {}) => ({
  src: `/images/photos/${name}.webp`,
  srcSet: `/images/photos/${name}-sm.webp 900w, /images/photos/${name}.webp 1920w`,
  alt,
  ...extra,
})

/** Home page hero — shown whole (never cropped), so keep it a wide landscape photo. */
export const heroPhoto = school('fancy-dress-group', 'New National High School children in fancy dress, posing together on campus')

/** Goddess Saraswati on her hamsa (swan) — painting, 1895, public domain (Wikimedia Commons). */
export const saraswati = {
  src: '/images/saraswati.webp',
  srcSet: '/images/saraswati-sm.webp 640w, /images/saraswati.webp 1200w',
  portrait: '/images/saraswati-portrait.webp',
  alt: 'Goddess Saraswati seated on a lotus on her swan, holding the veena and books, beside a peacock and lotus pond',
  credit: '“Saraswati on Hamsa”, 1895 painting (public domain)',
}

export const media = {
  aboutMain: school('science-exhibition', 'Students presenting a science experiment at the school science exhibition'),
  aboutSecondary: school('campus-building', 'The New National High School building in Boisar (W)'),
  academics: school('classroom', 'Students at their desks in a classroom'),
  admissions: school('girl-artwork', 'A student proudly showing her artwork in class'),
  studentLife: school('folk-dance', 'Students performing a folk dance at the Annual Day'),
  contact: school('student-campus', 'Student in front of the New National High School building'),
  facilities: school('sports-formation', 'Students forming a formation on the school ground'),
  gallery: school('celebration-crowd', 'Students celebrating together at school'),
  news: school('annual-day-stage', 'Annual Day stage at New National High School'),
  stats: school('parents-audience', 'Parents and guests watching the Annual Day programme'),
  quote: school('celebration-crowd', 'Students celebrating together at school'),
  videoPoster: school('annual-day-group', 'Students performing on stage at the Annual Day'),
}
