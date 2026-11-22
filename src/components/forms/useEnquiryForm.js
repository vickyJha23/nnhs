import { useState } from 'react'
import { submitEnquiry } from '../../services/enquiryService'

export const PHONE_RE = /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Shared form state + validation + WhatsApp submission.
 * `validate(values)` returns an { field: message } object.
 */
export function useEnquiryForm({ type, initial, validate }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success
  const [result, setResult] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    // Honeypot: bots fill hidden fields
    if (e.currentTarget.elements.company?.value) return

    const found = validate(values)
    const keys = Object.keys(found).filter((k) => found[k])
    if (keys.length) {
      setErrors(found)
      // Focus the first invalid field in on-screen (DOM) order
      const firstInvalid = Array.from(e.currentTarget.elements).find((el) => keys.includes(el.name))
      firstInvalid?.focus()
      return
    }
    setStatus('submitting')
    // submitEnquiry must run synchronously inside the submit handler so the
    // browser treats the WhatsApp tab as user-initiated (not a popup).
    const res = submitEnquiry(type, values)
    setResult(res)
    setStatus('success')
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setStatus('idle')
    setResult(null)
  }

  const field = (name) => ({ name, value: values[name] ?? '', onChange, error: errors[name] })

  return { values, errors, status, result, onSubmit, reset, field }
}
