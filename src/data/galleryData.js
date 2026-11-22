import { school } from './media'

/**
 * GALLERY — the school's own photos (Google Maps listing + frames from the
 * school's YouTube channel). Add more with:
 *   g('file-name', 'Alt text', 'Category', widthPx, heightPx)
 * Later this list can come from Firebase / Supabase — see services/contentService.js
 */
const g = (name, alt, category, w, h) => ({ ...school(name, alt), category, w, h })

export const galleryCategories = ['All', 'Campus', 'Classrooms', 'Sports', 'Events', 'Celebrations', 'Activities', 'Students']

export const galleryItems = [
  g('vegetable-day', 'Pre-primary Vegetable Day activity', 'Activities', 2400, 1800),
  g('independence-day', 'Independence Day performance in the school courtyard', 'Celebrations', 1280, 720),
  g('science-exhibition', 'Students at the science exhibition', 'Activities', 1080, 1094),
  g('annual-day-banner', 'Annual Day celebration', 'Events', 1280, 720),
  g('school-building', 'The school building', 'Campus', 1080, 960),
  g('sports-formation', 'Students in a formation on the ground', 'Sports', 1080, 1152),
  g('folk-dance', 'Folk dance at the Annual Day', 'Events', 1280, 720),
  g('girl-artwork', 'Student showing her artwork in class', 'Classrooms', 1280, 720),
  g('drawing-competition', 'Drawing competition entry', 'Students', 1080, 1056),
  g('annual-day-kids', 'Little ones on stage at the Annual Day', 'Events', 1280, 720),
  g('smart-class', 'Smart-class lesson', 'Classrooms', 1080, 960),
  g('sports-drill', 'Drill on the school ground', 'Sports', 1080, 960),
  g('maharashtrian-dance', 'Traditional Maharashtrian performance', 'Celebrations', 1280, 720),
  g('picnic', 'School picnic', 'Students', 1080, 1056),
  g('celebration-crowd', 'Students celebrating together', 'Celebrations', 1280, 720),
  g('little-dancers', 'Pre-primary children dancing outdoors', 'Students', 1280, 720),
  g('classroom', 'Students in a classroom', 'Classrooms', 720, 730),
  g('army-act', 'Army act on the Annual Day stage', 'Events', 1280, 720),
  g('traditional-dress', 'Children in traditional dress on stage', 'Celebrations', 1280, 720),
  g('students-campus', 'Students gathered on campus', 'Campus', 1280, 720),
  g('teachers-day', 'Teachers’ Day celebration', 'Celebrations', 1080, 1056),
  g('annual-day-dance', 'Dance performance at the Annual Day', 'Events', 1280, 720),
  g('teacher-rally', 'Independence Day rally', 'Celebrations', 1070, 1152),
  g('parents-audience', 'Parents and guests at the Annual Day', 'Events', 1280, 720),
]
