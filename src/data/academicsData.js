/**
 * Academics content. The stage structure follows the classes listed in
 * schoolData.js (Nursery – Class 10). Subject lists are placeholders —
 * confirm with the school office before launch.
 */

import { school } from './media'

export const philosophy = {
  heading: 'Understanding first. Excellence follows.',
  body: [
    'Our approach to learning starts with clarity. Concepts are introduced step by step, practised regularly and revisited until they are truly understood — not just memorised for an examination.',
    'Teachers use questions, discussion, examples from daily life and hands-on tasks so that children stay curious and engaged. Regular assessment helps us spot where a student needs support early, and keep parents informed.',
  ],
}

export const stages = [
  {
    key: 'pre-primary',
    image: school('little-dancers', 'Pre-primary children performing outdoors'),
    name: 'Pre-Primary',
    range: 'Nursery · Jr. KG · Sr. KG',
    focus:
      'Play-based learning that builds language, early numbers, fine motor skills and the confidence to explore in a warm, secure setting.',
    subjects: 'Nursery · Jr. KG · Sr. KG — pre-primary section listed in UDISE+',
  },
  {
    key: 'primary',
    image: school('annual-day-kids', 'Primary students performing at the Annual Day'),
    name: 'Primary',
    range: 'Classes 1 – 4',
    focus:
      'Strong reading, writing and number skills, with environmental studies, art and physical education that make learning joyful.',
    subjects: 'English · Marathi · Hindi · Mathematics · EVS · Art · PE (as per State Board)',
  },
  {
    key: 'upper-primary',
    image: school('classroom', 'Upper primary students at their desks'),
    name: 'Upper Primary',
    range: 'Classes 5 – 7',
    focus:
      'Deeper subject learning, independent study habits and project work that develop reasoning and communication.',
    subjects: 'English · Marathi · Hindi · Mathematics · Science · History · Geography',
  },
  {
    key: 'secondary',
    image: school('science-exhibition', 'Secondary students at the science exhibition'),
    name: 'Secondary',
    range: 'Classes 8 – 10',
    focus:
      'Focused preparation for the Class 10 board examination, with guidance on study planning, revision and the choices that lie ahead.',
    subjects: 'English · Hindi · Marathi · Algebra · Geometry · Science 1 & 2 · History & Political Science · Geography — SSC Board',
  },
]

export const beyondTextbooks = [
  { icon: 'FlaskConical', title: 'Projects', text: 'Individual and group projects that turn lessons into something students make and present.' },
  { icon: 'Hand', title: 'Experiential Learning', text: 'Demonstrations, activities and observation that make abstract ideas concrete.' },
  { icon: 'Monitor', title: 'Technology', text: 'Purposeful use of digital tools to support understanding and build basic digital skills.' },
  { icon: 'MessagesSquare', title: 'Communication', text: 'Recitation, speeches and class presentations that grow confidence in speaking.' },
  { icon: 'Puzzle', title: 'Problem Solving', text: 'Reasoning tasks and real-world questions that teach children how to think, not what to think.' },
  { icon: 'Palette', title: 'Creative Expression', text: 'Art, craft, music and performance as a natural part of the school week.' },
]

export const development = [
  { title: 'Academic Growth', points: ['Strong fundamentals in every subject', 'Regular assessment and feedback', 'Remedial support where needed'] },
  { title: 'Personal Growth', points: ['Discipline and good habits', 'Confidence and communication', 'Respect, empathy and responsibility'] },
]

/** Results — add only verified board results here. Leave empty to show a placeholder. */
export const results = []
