/** Main menu. An item with `children` shows them as sub-pages; keep its `to` equal to the first child. */
export const mainNav = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'About the School', to: '/about', text: 'Our story, vision and values' },
      { label: 'Leadership', to: '/about#leadership', text: 'Chairman and principals' },
      { label: 'Principal’s Message', to: '/about#principal', text: 'A welcome to parents' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'Curriculum', to: '/academics', text: 'Nursery to Class 10' },
      { label: 'Student Zone', to: '/student-zone', text: 'SSC papers and study resources' },
    ],
  },
  {
    label: 'School Life',
    to: '/campus-facilities',
    children: [
      { label: 'Campus & Facilities', to: '/campus-facilities', text: 'Classrooms, library and more' },
      { label: 'Student Life', to: '/student-life', text: 'Sports, culture and celebrations' },
      { label: 'Gallery', to: '/gallery', text: 'Photos and videos' },
      { label: 'News & Events', to: '/news', text: 'What’s happening at school' },
    ],
  },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact', to: '/contact' },
]

export const footerNav = {
  school: [
    { label: 'About Us', to: '/about' },
    { label: 'Principal’s Message', to: '/about#principal' },
    { label: 'Student Life', to: '/student-life' },
    { label: 'News & Events', to: '/news' },
    { label: 'SSC Question Papers', to: '/student-zone' },
  ],
  explore: [
    { label: 'Academics', to: '/academics' },
    { label: 'Admissions', to: '/admissions' },
    { label: 'Campus & Facilities', short: 'Campus', to: '/campus-facilities' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Use', to: '/terms' },
  ],
}
