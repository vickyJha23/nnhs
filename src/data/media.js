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

/**
 * HERO SLIDES — full-screen, high-resolution (2560px) free-licence photos
 * (Unsplash / Pexels licence) of Indian school life, chosen for flawless
 * quality at full-screen size. Replace with professional photos of NNHS when
 * available (2560px+ wide, subject on the right so the headline stays clear).
 */
const hero = (name, alt) => ({
  src: `/images/hero/${name}.webp`,
  srcSet: `/images/hero/${name}-sm.webp 760w, /images/hero/${name}-md.webp 1280w, /images/hero/${name}.webp 2560w`,
  alt,
})

export const heroSlides = [
  { caption: 'Digital Learning Lab', image: hero('hero-computer-lab', 'Students in uniform learning in a modern digital computer lab') },
  { caption: 'Hands-on STEM Learning', image: hero('hero-stem-lab', 'Students building a project together in a STEM lab') },
  { caption: 'A Love for Reading', image: hero('hero-library', 'Children reading together in a bright, modern library') },
  { caption: 'Curious About the World', image: hero('hero-globe', 'Students exploring a globe in the library') },
]

/** Goddess Saraswati on her hamsa (swan) — painting, 1895, public domain (Wikimedia Commons). */
export const saraswati = {
  src: '/images/saraswati.webp',
  srcSet: '/images/saraswati-sm.webp 640w, /images/saraswati.webp 1200w',
  portrait: '/images/saraswati-portrait.webp',
  alt: 'Goddess Saraswati seated on a lotus on her swan, holding the veena and books, beside a peacock and lotus pond',
  credit: '“Saraswati on Hamsa”, 1895 painting (public domain)',
}

export const media = {
  hero: heroSlides[0].image,
  aboutMain: school('science-exhibition', 'Students presenting a science experiment at the school science exhibition'),
  aboutSecondary: school('school-building', 'The New National High School building in Boisar (W)'),
  academics: school('smart-class', 'A teacher taking a digital smart-class lesson'),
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
