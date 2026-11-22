import { photo, school } from './media'

/**
 * Student life categories — photos are from the school's own events.
 */
export const studentLife = [
  { key: 'academics', title: 'Academics', text: 'Lessons, projects and presentations that make learning active.', image: school('girl-artwork', 'A student showing her artwork in class') },
  { key: 'sports', title: 'Sports', text: 'Games, drills and sports days that build fitness and team spirit.', image: school('sports-drill', 'Students in a drill on the school ground') },
  { key: 'cultural', title: 'Cultural Activities', text: 'Dance, music and drama on stage — and the courage to perform.', image: school('folk-dance', 'Students performing a folk dance') },
  { key: 'celebrations', title: 'Celebrations', text: 'Festivals and national days celebrated together as one school family.', image: school('independence-day', 'Independence Day performance in the courtyard') },
  { key: 'competitions', title: 'Competitions', text: 'Inter-house and school competitions that encourage healthy ambition.', image: school('drawing-competition', 'A student with her entry in the drawing competition') },
  { key: 'creative', title: 'Creative Activities', text: 'Art, craft and creative projects that let imagination lead.', image: school('vegetable-day', 'Pre-primary Vegetable Day activity') },
  { key: 'trips', title: 'Field Trips', text: 'Learning outside the classroom through visits and excursions.', image: school('picnic', 'Students enjoying the school picnic') },
  { key: 'community', title: 'Community Activities', text: 'Drives and programmes that teach children to care for others.', image: school('teacher-rally', 'Teacher leading the Independence Day rally') },
]
