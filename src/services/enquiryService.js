import { buildFormMessage, whatsappLink } from '../utils/whatsapp'

/**
 * ENQUIRY SERVICE — the single place every form submits through.
 * ─────────────────────────────────────────────────────────────────────────────
 * Today: each form is turned into a formatted WhatsApp message and opened in
 * WhatsApp, addressed to the school's number, ready for the parent to send.
 *
 * Later: set VITE_ENQUIRY_API_URL (see .env.example) — or replace `saveToBackend`
 * with a Firebase / Supabase insert — and every enquiry will ALSO be stored
 * in a database. No component needs to change.
 */

const API_URL = import.meta.env.VITE_ENQUIRY_API_URL

async function saveToBackend(type, data) {
  if (!API_URL) return { stored: false }
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, data, submittedAt: new Date().toISOString(), source: 'website' }),
      keepalive: true,
    })
    return { stored: res.ok }
  } catch {
    // Never block the WhatsApp hand-off because the backend is unreachable.
    return { stored: false }
  }
}

const FORM_DEFINITIONS = {
  admission: {
    title: 'New Admission Enquiry',
    rows: (d) => [
      ['Parent Name', d.parentName],
      ['Student Name', d.studentName],
      ['Student Date of Birth', d.dob ? new Date(d.dob).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : ''],
      ['Current Class', d.currentClass],
      ['Class Applying For', d.applyingFor],
      ['Parent Phone', d.phone],
      ['Email', d.email],
      ['Current School', d.currentSchool],
      ['Preferred Contact', d.contactMethod],
      ['Message', d.message],
    ],
  },
  contact: {
    title: 'New Website Message',
    rows: (d) => [
      ['Name', d.name],
      ['Phone', d.phone],
      ['Email', d.email],
      ['Subject', d.subject],
      ['Message', d.message],
    ],
  },
  quick: {
    title: 'Admission Enquiry (Quick Form)',
    rows: (d) => [
      ['Parent Name', d.parentName],
      ['Student Name', d.studentName],
      ['Class Applying For', d.applyingFor],
      ['Parent Phone', d.phone],
      ['Message', d.message],
    ],
  },
  visit: {
    title: 'Campus Visit Request',
    rows: (d) => [
      ['Parent Name', d.name],
      ['Phone', d.phone],
      ['Preferred Date', d.date],
      ['Message', d.message],
    ],
  },
}

/**
 * Must be called directly from a submit/click handler so the browser allows
 * the new tab. Returns the link so the UI can offer a manual fallback.
 */
export function submitEnquiry(type, data) {
  const def = FORM_DEFINITIONS[type]
  if (!def) throw new Error(`Unknown enquiry type: ${type}`)

  const message = buildFormMessage(def.title, def.rows(data))
  const link = whatsappLink(message)

  let opened = false
  if (link) {
    const win = window.open(link, '_blank', 'noopener')
    opened = !!win
    // Some browsers return null with noopener even when the tab opened, so the
    // success screen always shows an "Open WhatsApp" button as well.
  }

  // Fire-and-forget backend save (no-op until configured)
  saveToBackend(type, data)

  return { link, opened, message }
}
