import { Send } from 'lucide-react'
import Button from '../ui/Button'
import FormField from './FormField'
import FormSuccess from './FormSuccess'
import { EMAIL_RE, PHONE_RE, useEnquiryForm } from './useEnquiryForm'

const SUBJECTS = ['General enquiry', 'Admissions', 'Campus visit', 'Fees', 'Existing student', 'Careers / teaching', 'Other']

const initial = { name: '', phone: '', email: '', subject: '', message: '' }

const validate = (v) => ({
  name: v.name.trim().length < 2 ? 'Please enter your name.' : undefined,
  phone: !PHONE_RE.test(v.phone.trim()) ? 'Enter a valid 10-digit mobile number.' : undefined,
  email: v.email && !EMAIL_RE.test(v.email.trim()) ? 'Enter a valid email address.' : undefined,
  message: v.message.trim().length < 5 ? 'Please write a short message.' : undefined,
})

export default function ContactForm() {
  const { status, result, onSubmit, reset, field } = useEnquiryForm({ type: 'contact', initial, validate })
  if (status === 'success') return <FormSuccess title="Message ready to send" result={result} onReset={reset} />

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Your Name" required autoComplete="name" {...field('name')} />
        <FormField label="Phone Number" type="tel" inputMode="tel" required autoComplete="tel" placeholder="98765 43210" {...field('phone')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <FormField label="Subject" as="select" options={SUBJECTS} {...field('subject')} />
        <FormField label="Message" as="textarea" required className="sm:col-span-2" {...field('message')} />
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.78rem] text-muted">Opens WhatsApp with your message ready to send.</p>
        <Button type="submit" size="lg" icon={Send} className="w-full sm:w-auto">
          Send Message
        </Button>
      </div>
    </form>
  )
}
