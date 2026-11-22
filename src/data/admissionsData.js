/**
 * Admission process — a suggested flow. Confirm with the school and edit.
 */
export const admissionSteps = [
  { title: 'Enquiry', text: 'Fill in the enquiry form, call, or message us on WhatsApp. Our office will get in touch.' },
  { title: 'School Visit', text: 'Visit the campus, meet our staff and see where your child will learn.' },
  { title: 'Application', text: 'Collect and submit the application form with the required documents.' },
  { title: 'Interaction', text: 'A friendly, age-appropriate interaction with the child, where applicable.' },
  { title: 'Confirmation', text: 'Complete the formalities and fee payment to confirm your child’s seat.' },
]

export const requiredDocuments = [
  'Birth certificate of the child',
  'Recent passport-size photographs',
  'Aadhaar card (child and parent)',
  'Previous school leaving certificate & report card (if applicable)',
  '[CONFIRM FULL DOCUMENT LIST]',
]

export const admissionFaqs = [
  { q: 'Are admissions open for 2026–27?', a: 'Yes — admissions for the 2026–27 academic year are open from Nursery to Class 10, subject to seat availability. Send an enquiry or call the school office to begin.' },
  { q: 'Which board and medium does the school follow?', a: 'New National High School is an English-medium school following the Maharashtra State Board, with students appearing for the SSC (Class 10) board examination. UDISE code 27361115625.' },
  { q: 'Which classes does the school have?', a: 'Pre-primary (Nursery, Jr. KG, Sr. KG) through Class 10, in a co-educational setting.' },
  { q: 'Where is the school located?', a: 'Ramchandra Nagar, Ranishigaon Road, Katkarpada Road, Ganesh Nagar, Boisar (W), Palghar 401501 — use “Get Directions” on the Contact page for Google Maps navigation.' },
  { q: 'What are the school timings?', a: 'The school opens at 7:00 AM (as listed on Google Maps). Please contact the office for class-wise timings.' },
  { q: 'Is the campus accessible?', a: 'Yes — Google Maps lists a wheelchair-accessible entrance, seating, toilet and parking.' },
  { q: 'What is the fee structure?', a: 'Please contact the school office for the current fee structure. [ADD DETAILS OR KEEP AS IS]' },
  { q: 'Can we visit the school before applying?', a: 'Absolutely — call or message us on WhatsApp and we’ll arrange a convenient time for a campus visit.' },
]

/** Options used by the enquiry form. */
export const classOptions = [
  'Nursery',
  'Jr. KG',
  'Sr. KG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
]
export const currentClassOptions = ['Not yet in school', 'Playgroup', ...classOptions]
export const contactMethods = ['WhatsApp', 'Phone Call', 'Email']
