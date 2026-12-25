/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SCHOOL MASTER DATA — edit this one file to update details across the site.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Anything written as [IN SQUARE BRACKETS] is a placeholder. Links (mailto:,
 *  social icons…) are hidden automatically while a value is a placeholder.
 *
 *  SOURCES (checked Nov 2026):
 *   • Crest                    → Estd. 2009, Boisar (W.)
 *   • Google Maps listing       → name, Marathi name, address, phone 077568 18268,
 *                                 opens 7 AM, plus code, wheelchair-accessible features
 *   • UDISE+ record 27361115625 (via schools.org.in) → established 2009, English medium,
 *                                 Class 1–10 + pre-primary, co-educational, head teacher
 *                                 "Sham Sundar Yadav", 243 students, 9 teachers (all
 *                                 professionally qualified), library 389 books, playground
 *   • UniApply directory        → email exploreshyam@gmail.com (matches UDISE masked "ex***@gmail.com")
 *   • School's YouTube / Instagram channels → events, photos
 *  SSC index number was NOT found publicly — add it when available.
 */

export const school = {
  name: 'New National High School',
  shortName: 'NNHS',
  tagline: 'Shaping Young Minds for a Better Tomorrow',
  crestMotto: 'The Future Begins Here',
  established: 2009,
  marathiName: 'न्यू नॅशनल माध्यमिक शाळा',
  udise: '27361115625',
  sscIndexNumber: '[ADD SSC INDEX NUMBER]',

  // ── Academic profile ────────────────────────────────────────────────────────
  medium: 'English Medium', // CONFIRM
  affiliation: 'Maharashtra State Board (SSC)',
  affiliationNumber: 'UDISE 27361115625',
  classes: 'Nursery to Class 10', // CONFIRM
  schoolType: 'Co-educational Day School', // CONFIRM

  // ── Admissions ──────────────────────────────────────────────────────────────
  // Set to true ONLY when the school confirms admissions are open.
  admissionsOpen: true,
  academicYear: '2027–28',

  // ── People ──────────────────────────────────────────────────────────────────
  principal: {
    title: 'Principal, Secondary Section',
    photo: '/images/leadership/principal-secondary.webp',
  },

  // ── Contact ─────────────────────────────────────────────────────────────────
  contact: {
    // Verified on the school's Google Maps listing.
    phoneDisplay: '+91 77568 18268',
    phoneDial: '+917756818268',
    // WhatsApp number in international format, digits only (country code first).
    // ALL website forms are delivered to this WhatsApp number.
    whatsapp: '917756818268',
    // Official email listed on the school's Facebook page (Intro section)
    email: 'newnationalhighschoolboisar@gmail.com',
    officeHours: [
      // Google Maps shows the school opening at 7 AM. CONFIRM closing time.
      { days: 'School days', time: 'Opens 7:00 AM' },
      { days: 'Sunday & Public Holidays', time: 'Closed' },
    ],
  },

  address: {
    line1: 'Ramchandra Nagar, Ranishigaon Road',
    line2: 'Katkarpada Road, Ganesh Nagar',
    city: 'Boisar (W)',
    district: 'Palghar',
    state: 'Maharashtra',
    pin: '401501',
  },

  geo: {
    lat: 19.8165023,
    lng: 72.7599815,
    plusCode: 'RQ85+JX Boisar',
    // Optional: paste the "Share → Link" from the school's Google Business profile.
    googleMapsUrl: 'https://www.google.com/maps/place/NEW+NATIONAL+HIGH+SCHOOL+BOISAR/@19.8165023,72.7599815,17z',
  },

  social: {
    instagram: 'https://www.instagram.com/nnhs_boisar/',
    youtube: 'https://www.youtube.com/channel/UCdVdYg5-vXDWIxFja0ad9GA',
    facebook: 'https://www.facebook.com/nnhighschoolboisar/',
  },

  // Featured YouTube video (ID after "watch?v="). Set to '' to hide the video block.
  featuredVideoId: 'c5rMW0_AD7Q',

  // Optional downloadable prospectus — place the PDF in /public and set '/prospectus.pdf'
  prospectusUrl: '',

  /**
   * Verified statistics only. Leave empty to hide the stats band.
   * Example: { value: 650, suffix: '+', label: 'Students' }
   */
  stats: [
    { value: 100, suffix: '%', label: 'Professionally Qualified Teachers' },
  ],

  /** From Google Maps "About" → Accessibility */
  accessibility: ['Wheelchair-accessible entrance', 'Wheelchair-accessible seating', 'Wheelchair-accessible toilet', 'Wheelchair-accessible parking'],
}

/** Leadership cards on the About page. Positions only, no personal names. */
export const leadership = [
  { role: 'Founder & Chairman', photo: '/images/leadership/chairman.webp',
    // DRAFT quotes: each person should approve or replace their own before launch.
    quote: 'A school is built not with bricks alone, but with the trust of families and the dreams of their children.' },
  { role: school.principal.title, photo: school.principal.photo,
    quote: 'Discipline and steady effort turn ability into achievement. We help every student prepare for the board exam and for life.' },
  { role: 'Principal, Primary Section', photo: '/images/leadership/principal-primary.webp',
    quote: 'Every little child learns in their own way. With patience and care, we help them discover the joy of learning.' },
]

/** Years since establishment — derived from the crest, so always accurate. */
export const yearsOfService = () => new Date().getFullYear() - school.established

export const fullAddress = () => {
  const a = school.address
  return `${a.line1}, ${a.line2}, ${a.city}, ${a.district}, ${a.state} ${a.pin}`
}
