import { school } from './media'

/**
 * NEWS & EVENTS — real school events, each linked to the school's own video.
 * `date` (YYYY-MM-DD) is optional; `dateLabel` is shown when no exact date is known.
 * type: 'News' | 'Event' | 'Announcement' | 'Achievement' | 'Upcoming'
 */
const yt = (id) => `https://www.youtube.com/shorts/${id}`

export const events = [
  {
    id: 'admissions-2027-28',
    type: 'Announcement',
    date: '',
    dateLabel: 'Academic Year 2027–28',
    title: 'Admissions Open for 2027–28',
    excerpt: 'Admissions are open from Nursery to Class 10 (English Medium, State Board). Enquire online, on WhatsApp or visit the school office.',
    image: school('girl-artwork', 'Student showing artwork in class'),
    link: '/admissions',
  },
  {
    id: 'sports-day-2025',
    type: 'Event',
    dateLabel: '2025',
    title: 'Sports Day 2025',
    excerpt: 'Races, drills and team games on the school ground — a day of fitness, fun and house spirit.',
    image: school('sports-formation', 'Students in a formation on sports day'),
    link: yt('TpSNjnAM_nM'),
  },
  {
    id: 'ganesh-2025',
    type: 'Event',
    dateLabel: '2025',
    title: 'Ganesh Chaturthi Celebration',
    excerpt: 'Students and teachers welcomed Bappa with eco-friendly decorations, aarti and cultural programmes.',
    image: school('maharashtrian-dance', 'Traditional performance'),
    link: yt('WUPZTi9zkCg'),
  },
  {
    id: 'science-exhibition',
    type: 'Achievement',
    dateLabel: 'Science Exhibition',
    title: 'Young Scientists at the Science Exhibition',
    excerpt: 'Students explained their experiments and working models to visitors with confidence and curiosity.',
    image: school('science-exhibition', 'Students at the science exhibition'),
    link: yt('-J1yZSTV7DE'),
  },
  {
    id: 'picnic-2024',
    type: 'Event',
    dateLabel: '2024',
    title: 'School Picnic 2024',
    excerpt: 'A joyful day out for students — learning to explore, share and enjoy together.',
    image: school('picnic', 'Students at the school picnic'),
    link: yt('5O5J-oS3KmY'),
  },
  {
    id: 'annual-function',
    type: 'Event',
    dateLabel: 'Annual Function',
    title: 'Annual Day Celebration',
    excerpt: 'Dance, drama and patriotic acts — every class took the stage in front of proud parents.',
    image: school('annual-day-banner', 'Annual Day celebration'),
    link: 'https://www.youtube.com/channel/UCdVdYg5-vXDWIxFja0ad9GA/videos',
  },
]
