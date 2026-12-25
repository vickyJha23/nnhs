/**
 * Notice board on the home page. Newest first. Edit, add or remove freely.
 * Only publish notices the school has confirmed.
 */
import { school } from './schoolData'

export const notices = [
  { tag: 'Admissions', title: `Admissions open for ${school.academicYear}: ${school.classes}`, to: '/admissions' },
  { tag: 'Parents', title: 'Documents usually required for admission', to: '/admissions' },
  { tag: 'Students', title: 'SSC previous year question papers are available to download', to: '/student-zone' },
  { tag: 'Office', title: 'School opens at 7:00 AM on school days. Closed on Sundays and public holidays', to: '/contact' },
]
