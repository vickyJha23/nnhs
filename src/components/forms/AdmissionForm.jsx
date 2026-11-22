import { Lock, Send } from 'lucide-react'
import Button from '../ui/Button'
import FormField from './FormField'
import FormSuccess from './FormSuccess'
import { EMAIL_RE, PHONE_RE, useEnquiryForm } from './useEnquiryForm'
import { classOptions, contactMethods, currentClassOptions } from '../../data/admissionsData'

const initial = {
  parentName: '',
  studentName: '',
  dob: '',
  currentClass: '',
  applyingFor: '',
  phone: '',
  email: '',
  currentSchool: '',
  message: '',
  contactMethod: 'WhatsApp',
}

const validate = (v) => {
  const email = v.email.trim()
  return {
    parentName: v.parentName.trim().length < 2 ? 'Please enter the parent’s name.' : undefined,
    studentName: v.studentName.trim().length < 2 ? 'Please enter the student’s name.' : undefined,
    dob: !v.dob ? 'Please enter the date of birth.' : new Date(v.dob) > new Date() ? 'Date of birth cannot be in the future.' : undefined,
    applyingFor: !v.applyingFor ? 'Please choose a class.' : undefined,
    phone: !PHONE_RE.test(v.phone.trim()) ? 'Enter a valid 10-digit mobile number.' : undefined,
    email:
      email && !EMAIL_RE.test(email)
        ? 'Enter a valid email address.'
        : v.contactMethod === 'Email' && !email
          ? 'Please add an email, or choose another contact method.'
          : undefined,
  }
}

export default function AdmissionForm() {
  const { status, result, onSubmit, reset, field, values } = useEnquiryForm({ type: 'admission', initial, validate })

  if (status === 'success') return <FormSuccess title="Enquiry ready to send" result={result} onReset={reset} />

  const today = new Date().toISOString().split('T')[0]

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="enquiry-form-title" className="min-w-0">
      <h3 id="enquiry-form-title" className="sr-only">
        Admission enquiry form
      </h3>
      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <fieldset className="min-w-0">
        <legend className="mb-5 flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-bronze-deep uppercase">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[0.65rem] text-white">1</span>
          Student details
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Student Name" required autoComplete="off" {...field('studentName')} />
          <FormField label="Date of Birth" type="date" max={today} required {...field('dob')} />
          <FormField label="Current Class" as="select" options={currentClassOptions} {...field('currentClass')} />
          <FormField label="Class Applying For" as="select" options={classOptions} required {...field('applyingFor')} />
          <FormField label="Current School" className="sm:col-span-2" autoComplete="off" {...field('currentSchool')} />
        </div>
      </fieldset>

      <fieldset className="mt-9 min-w-0">
        <legend className="mb-5 flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-bronze-deep uppercase">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[0.65rem] text-white">2</span>
          Parent details
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Parent Name" required autoComplete="name" {...field('parentName')} />
          <FormField label="Parent Phone Number" type="tel" inputMode="tel" required autoComplete="tel" placeholder="98765 43210" {...field('phone')} />
          <FormField label="Email" type="email" autoComplete="email" required={values.contactMethod === 'Email'} {...field('email')} />
          <div>
            <p className="mb-2 block text-[0.8rem] font-bold text-ink" id="pref-label">
              Preferred Contact Method
            </p>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-labelledby="pref-label">
              {contactMethods.map((m) => (
                <label
                  key={m}
                  className={`flex h-[50px] cursor-pointer items-center justify-center rounded-lg border text-center text-[0.8rem] font-semibold transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bronze ${
                    values.contactMethod === m ? 'border-ink bg-ink text-white' : 'border-stone bg-white text-ink hover:border-bronze'
                  }`}
                >
                  <input type="radio" name="contactMethod" value={m} checked={values.contactMethod === m} onChange={field('contactMethod').onChange} className="sr-only" />
                  {m}
                </label>
              ))}
            </div>
          </div>
          <FormField label="Message" as="textarea" className="sm:col-span-2" placeholder="Anything you’d like us to know or questions you have…" {...field('message')} />
        </div>
      </fieldset>

      <div className="mt-9 flex flex-col gap-4 border-t border-stone pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-muted sm:max-w-xs">
          <Lock size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Submitting opens WhatsApp with your enquiry ready to send to the school. Your details are used only to respond to you.
        </p>
        <Button type="submit" size="lg" icon={Send} disabled={status === 'submitting'} className="h-auto! min-h-14 w-full py-3 text-center whitespace-normal! sm:w-auto">
          Request Admission Information
        </Button>
      </div>
    </form>
  )
}
