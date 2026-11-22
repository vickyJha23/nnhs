import { createContext, useContext } from 'react'

/**
 * Shared "open the enquiry form / admissions poster" actions.
 *
 * Kept in its own (non-component) file so React Fast Refresh can hot-update the
 * provider safely during development. The default value also works on its own:
 * it fires a window event that the provider listens for — so an Enquire button
 * can never silently do nothing.
 */
export const ENQUIRY_EVENT = 'nnhs:open'

const fire = (what) => window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: what }))

export const EnquiryCtx = createContext({
  openEnquiry: () => fire('form'),
  openPoster: () => fire('poster'),
})

export const useEnquiry = () => useContext(EnquiryCtx)
