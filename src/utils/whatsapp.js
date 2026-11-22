import { school } from '../data/schoolData'
import { isPlaceholder } from './content'

/**
 * WHATSAPP INTEGRATION
 * ─────────────────────────────────────────────────────────────────────────────
 * The WhatsApp number is configured once in src/data/schoolData.js
 * (school.contact.whatsapp). Every CTA and every form on the site uses it.
 */

export const whatsappNumber = () => String(school.contact.whatsapp || '').replace(/\D/g, '')

export const isWhatsAppConfigured = () => !isPlaceholder(school.contact.whatsapp) && whatsappNumber().length >= 10

export const DEFAULT_WA_MESSAGE = `Hello ${school.name}, I would like to know more about the school.`

/** wa.me deep link — opens the WhatsApp app on mobile and WhatsApp Web on desktop. */
export const whatsappLink = (message = DEFAULT_WA_MESSAGE) =>
  isWhatsAppConfigured() ? `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(message)}` : null

const stamp = () =>
  new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

/**
 * Turns a form submission into a neatly formatted WhatsApp message.
 * WhatsApp renders *text* as bold and _text_ as italic.
 *
 * @param {string} title   e.g. "New Admission Enquiry"
 * @param {Array<[string, string]>} rows  label/value pairs, in display order
 */
export const buildFormMessage = (title, rows) => {
  const lines = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `*${label}:* ${String(value).trim()}`)

  return [
    `*${title}*`,
    `${school.name}`,
    '------------------------------',
    ...lines,
    '------------------------------',
    `_Sent from the school website · ${stamp()}_`,
  ].join('\n')
}
