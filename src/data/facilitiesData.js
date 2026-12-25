/**
 * CAMPUS & FACILITIES
 * ─────────────────────────────────────────────────────────────────────────────
 * Only facilities with `enabled: true` are shown. Before launch, confirm each
 * one with the school, replace its (stock) photo with a real one, and set
 * `enabled: false` for anything the school does not have.
 *
 * Transport and hostel are disabled because public listings indicate the school
 * is a day school without its own transport — enable them only if confirmed.
 */

import { photo, school } from './media'

export const facilities = [
  {
    key: 'classrooms',
    enabled: true,
    title: 'Classrooms',
    text: 'Bright, orderly classrooms designed for attentive learning and active participation.',
    image: school('classroom', 'Students at their desks in a classroom'),
  },
  {
    key: 'library',
    enabled: true,
    title: 'Library',
    text: 'A growing library (389 books per UDISE+) where reading habits are built and curiosity is encouraged.',
    image: photo('library', 'Children reading in a school library (representative photo)'),
  },
  {
    key: 'computer-lab',
    enabled: true,
    title: 'Smart Digital Classroom',
    text: 'Lessons brought alive on a digital screen — videos, diagrams and interactive content.',
    image: { src: '/videos/smart-class-lesson-poster.webp', alt: 'Smart-class lesson on an interactive digital board' },
    video: '/videos/smart-class-lesson.mp4',
  },
  {
    key: 'science-lab',
    enabled: true,
    title: 'Science & Exhibitions',
    text: 'Experiments, models and the annual science exhibition bring science lessons to life.',
    image: school('science-exhibition', 'Students demonstrating an experiment at the science exhibition'),
  },
  {
    key: 'playground',
    enabled: true,
    title: 'Playground & Sports',
    text: 'Open space for games, physical education, drills and sports practice.',
    image: school('sports-drill', 'Students doing a drill on the school ground'),
  },
  {
    key: 'activities',
    enabled: true,
    title: 'Stage & Events',
    text: 'Annual Day, cultural programmes and celebrations — every child gets a chance on stage.',
    image: school('annual-day-stage', 'The Annual Day stage'),
  },
  {
    key: 'transport',
    enabled: false,
    title: 'Transportation',
    text: '[CONFIRM TRANSPORT ROUTES & DETAILS]',
    image: { src: '', alt: 'School transport', label: 'Photo: School bus' },
  },
]

export const safety = {
  heading: 'Safety & Well-being',
  text:
    'A child learns best when they feel safe. Supervised entry and dismissal, attentive staff and clear routines are part of everyday school life.',
  points: [
    'Supervised arrival and dismissal',
    'Attentive teachers and support staff',
    'Wheelchair-accessible entrance, seating & toilet',
    'Pucca boundary wall around the campus',
  ],
}

export const activeFacilities = () => facilities.filter((f) => f.enabled)
