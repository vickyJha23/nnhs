/**
 * SSC (CLASS 10) PREVIOUS YEAR QUESTION PAPERS — Maharashtra State Board
 * ─────────────────────────────────────────────────────────────────────────────
 * Links point to publicly hosted PDFs of past board papers (source: AglaSem
 * docs, one 2025 English paper via CollegeDekho). All links were checked live
 * (Nov 2026). The Maharashtra Board website does not publish past papers online.
 *
 * To host papers on this website instead: put PDFs in /public/papers/<year>/
 * and set `pdf: '/papers/2026/algebra.pdf'` (and remove `view`).
 *
 * Notes to verify before launch:
 *  • 2026 Marathi file is the 1st-language paper; English-medium students take
 *    Marathi 2nd/3rd language — replace when the correct paper is available.
 *  • 2022–2025 Marathi/English levels are not stated by the source.
 */

export const sscSubjects = [
  { key: 'english', name: 'English', note: '1st Language', group: 'Languages', color: 'from-crimson to-crimson-deep' },
  { key: 'hindi', name: 'Hindi', note: '2nd / 3rd Language', group: 'Languages', color: 'from-saffron to-[#c46a0c]' },
  { key: 'marathi', name: 'Marathi', note: 'Language paper', group: 'Languages', color: 'from-[#7b3fa0] to-[#55246f]' },
  { key: 'algebra', name: 'Mathematics Part I', note: 'Algebra', group: 'Mathematics', color: 'from-ink-3 to-ink' },
  { key: 'geometry', name: 'Mathematics Part II', note: 'Geometry', group: 'Mathematics', color: 'from-[#1f5fa8] to-ink-3' },
  { key: 'science1', name: 'Science & Technology', note: 'Part 1', group: 'Science', color: 'from-[#1f8f4e] to-[#156b3a]' },
  { key: 'science2', name: 'Science & Technology', note: 'Part 2', group: 'Science', color: 'from-[#178a83] to-[#0f625d]' },
  { key: 'history', name: 'History & Political Science', note: 'Social Science Part I', group: 'Social Science', color: 'from-bronze to-bronze-deep' },
  { key: 'geography', name: 'Geography', note: 'Social Science Part II', group: 'Social Science', color: 'from-[#5b7d2a] to-[#3f5a1b]' },
]

const ag = (id) => ({ pdf: `https://cdn.aglasem.com/aglasem-doc/${id}/${id}.pdf`, view: `https://docs.aglasem.com/view/${id}` })

export const sscPapers = {
  2026: {
    label: 'March 2026',
    papers: {
      english: ag('e87e6f22-a90b-11f1-95de-0aa932765c8b'),
      hindi: ag('b7880634-a90c-11f1-8532-0aa932765c8b'),
      marathi: { ...ag('f7f81d4e-a90c-11f1-a855-0aa932765c8b'), caution: '1st Language paper' },
      algebra: ag('f97827ea-a90c-11f1-b3dd-0aa932765c8b'),
      geometry: ag('fac25a94-a90c-11f1-b279-0aa932765c8b'),
      science1: ag('fc1c1894-a90c-11f1-9cd8-0aa932765c8b'),
      science2: ag('fd4e7860-a90c-11f1-9c34-0aa932765c8b'),
      history: ag('ebf03be4-a90c-11f1-b8bb-0aa932765c8b'),
      geography: ag('ea8e7226-a90b-11f1-850d-0aa932765c8b'),
    },
  },
  2025: {
    label: 'March 2025',
    papers: {
      english: { pdf: 'https://static.collegedekho.com/media/uploads/2025/06/17/mh-board-class-10-english-first-language-03-n-815-2025.pdf' },
      hindi: ag('32854ed0-c9d1-11f0-9202-0a5e36bc6706'),
      marathi: ag('3288f24c-c9d1-11f0-9550-0a5e36bc6706'),
      algebra: ag('346c6b98-c9d1-11f0-a5c9-0a5e36bc6706'),
      geometry: ag('34a407f6-c9d1-11f0-ac5e-0a5e36bc6706'),
      science1: ag('3544de2e-c9d1-11f0-89d9-0a5e36bc6706'),
      science2: ag('35432b06-c9d1-11f0-8e69-0a5e36bc6706'),
      history: ag('32221aae-c9d1-11f0-98d6-0a5e36bc6706'),
      geography: ag('32250660-c9d1-11f0-a9d8-0a5e36bc6706'),
    },
  },
  2024: {
    label: 'March 2024',
    papers: {
      english: ag('388d7848-0b87-11ef-8131-0a5e36bc6706'),
      hindi: ag('38a69dd2-0b87-11ef-afc8-0a5e36bc6706'),
      marathi: ag('38974486-0b87-11ef-bb63-0a5e36bc6706'),
      algebra: ag('3aec622a-0b87-11ef-a55b-0a5e36bc6706'),
      geometry: ag('3aeb3c1a-0b87-11ef-9e92-0a5e36bc6706'),
      science1: ag('3b9d9e5a-0b87-11ef-894d-0a5e36bc6706'),
      science2: ag('3b8f857c-0b87-11ef-8397-0a5e36bc6706'),
      history: ag('3871a47e-0b87-11ef-bbad-0a5e36bc6706'),
      geography: ag('3864aa4e-0b87-11ef-9a96-0a5e36bc6706'),
    },
  },
  2023: {
    label: 'March 2023',
    papers: {
      english: ag('0d2792ee-c02b-11ee-a877-0a5e36bc6706'),
      hindi: ag('0f64c874-c02b-11ee-a385-0a5e36bc6706'),
      marathi: ag('0ed06ad0-c02b-11ee-a46f-0a5e36bc6706'),
      algebra: ag('0f897b06-c02b-11ee-bb5d-0a5e36bc6706'),
      geometry: ag('0fd9186e-c02b-11ee-a7a2-0a5e36bc6706'),
      science1: ag('101f00b8-c02b-11ee-b839-0a5e36bc6706'),
      science2: ag('10907900-c02b-11ee-8959-0a5e36bc6706'),
      history: ag('0e308d76-c02b-11ee-9455-0a5e36bc6706'),
      geography: ag('0dffc0ba-c02b-11ee-9c03-0a5e36bc6706'),
    },
  },
  2022: {
    label: 'March 2022',
    papers: {
      english: ag('8dfef388-b408-11ed-93e7-0a5e36bc6706'),
      hindi: ag('8c5b30e6-b408-11ed-8f5e-0a5e36bc6706'),
      marathi: ag('8e29303a-b408-11ed-9331-0a5e36bc6706'),
      algebra: ag('8be1f8de-b408-11ed-9588-0a5e36bc6706'),
      geometry: ag('8f82a7a4-b408-11ed-ba34-0a5e36bc6706'),
      science1: ag('8f77b7e0-b408-11ed-997a-0a5e36bc6706'),
      science2: ag('8f8ee47e-b408-11ed-8be5-0a5e36bc6706'),
      history: ag('918fa736-b408-11ed-85f4-0a5e36bc6706'),
      geography: ag('91f201d8-b408-11ed-9f6c-0a5e36bc6706'),
    },
  },
}

export const sscYears = Object.keys(sscPapers).sort((a, b) => b - a)

export const sscSourceAllYears = 'https://docs.aglasem.com/org/maharashtra-board/mh-class-10/question-paper'
