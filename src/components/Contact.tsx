import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, LoaderCircle, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company, contactDisplay, serviceNames } from '../config/company'
import { sendEnquiry, validateEnquiry, type EnquiryErrors, type EnquiryValues } from '../lib/enquiry'
import { Button } from './ui/button'
import { SectionHeading } from './SectionHeading'

export function Contact({ selectedService, onServiceChange }: { selectedService: string; onServiceChange: (value: string) => void }) {
  const [values, setValues] = useState<EnquiryValues>({ name: '', phone: '', email: '', service: '', message: '', website: '' })
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const request = useRef<AbortController | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  useEffect(() => () => request.current?.abort(), [])
  const currentValues = { ...values, service: selectedService }

  function change(field: keyof EnquiryValues, value: string) {
    if (field === 'service') onServiceChange(value)
    else setValues((previous) => ({ ...previous, [field]: value }))
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }))
    if (status === 'success' || status === 'error') { setStatus('idle'); setFeedback('') }
  }

  function validateField(field: keyof EnquiryValues) {
    const error = validateEnquiry(currentValues)[field]
    setErrors((previous) => ({ ...previous, [field]: error }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (request.current || status === 'sending') return
    const nextErrors = validateEnquiry(currentValues)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('idle')
      const first = Object.keys(nextErrors)[0]
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    setFeedback('')
    const controller = new AbortController()
    request.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      await sendEnquiry(currentValues, controller.signal)
      setStatus('success')
      setFeedback('Your enquiry has been received. Thank you for contacting Selvam Enterprises.')
      setValues({ name: '', phone: '', email: '', service: '', message: '', website: '' })
      onServiceChange('')
    } catch (error) {
      setStatus('error')
      setFeedback(error instanceof Error && error.name === 'AbortError' ? 'The request timed out. Delivery could not be confirmed. Please try again or contact us directly.' : error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      window.clearTimeout(timeout)
      request.current = null
      window.setTimeout(() => statusRef.current?.focus(), 0)
    }
  }

  const inputProps = (field: keyof EnquiryValues) => ({ name: field, id: `enquiry-${field}`, 'aria-invalid': !!errors[field], 'aria-describedby': errors[field] ? `error-${field}` : undefined, onBlur: () => validateField(field) })
  const error = (field: keyof EnquiryValues) => errors[field] ? <span className="field-error" id={`error-${field}`}>{errors[field]}</span> : null

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHeading eyebrow="LET’S TALK COMFORT">Let’s Take Care<br />of Your AC Needs.</SectionHeading>
          <p data-reveal>Get in touch with Selvam Enterprises for air conditioning installation, service, maintenance and repair enquiries.</p>
          <dl className="contact-details">
            <div><Phone size={20} strokeWidth={1.4} /><div><dt>GIVE US A CALL</dt><dd>{company.phone ? <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}>{contactDisplay.phone}</a> : contactDisplay.phone}</dd></div></div>
            <div><Mail size={20} strokeWidth={1.4} /><div><dt>WRITE TO US</dt><dd>{company.email ? <a href={`mailto:${company.email}`}>{contactDisplay.email}</a> : contactDisplay.email}</dd></div></div>
            <div><MapPin size={21} strokeWidth={1.4} /><div><dt>FIND US IN CHENNAI</dt><dd>{contactDisplay.address}<span>{company.location}</span></dd></div></div>
          </dl>
          {company.phone && company.whatsappNumber && <Button asChild variant="outline"><a href={`https://wa.me/${company.whatsappNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Contact on WhatsApp</a></Button>}
          <div className="contact-signoff"><span className="status-dot" />SELVAM ENTERPRISES<span className="signoff-line" /></div>
        </div>
        <form ref={form} onSubmit={submit} noValidate className="enquiry-form" aria-label="Service enquiry form" aria-busy={status === 'sending'}>
          <div className="form-heading"><h3>How can we help?</h3><span>ENQUIRY / 01</span></div>
          <p className="form-intro">Tell us a little about your requirement. All fields are required.</p>
          {!company.enquiryEndpoint && <p className="form-setup-notice"><AlertCircle size={15} /><span>Online enquiries will be available once our contact service is connected.</span></p>}
          <fieldset disabled={status === 'sending'}>
            <legend className="sr-only">Your contact details and service requirement</legend>
            <div className="form-row"><div className="form-field"><label htmlFor="enquiry-name">Full Name</label><input {...inputProps('name')} type="text" autoComplete="name" placeholder="Your full name" value={values.name} onChange={(e) => change('name', e.target.value)} maxLength={100} required />{error('name')}</div><div className="form-field"><label htmlFor="enquiry-phone">Phone Number</label><input {...inputProps('phone')} type="tel" autoComplete="tel" placeholder="Your phone number" value={values.phone} onChange={(e) => change('phone', e.target.value)} maxLength={25} required />{error('phone')}</div></div>
            <div className="form-row"><div className="form-field"><label htmlFor="enquiry-email">Email Address</label><input {...inputProps('email')} type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => change('email', e.target.value)} maxLength={254} required />{error('email')}</div><div className="form-field"><label htmlFor="enquiry-service">Service Required</label><select {...inputProps('service')} value={selectedService} onChange={(e) => change('service', e.target.value)} required><option value="" disabled>Select a service</option>{serviceNames.map((service) => <option key={service} value={service}>{service}</option>)}</select>{error('service')}</div></div>
            <div className="form-field"><label htmlFor="enquiry-message">Message</label><textarea {...inputProps('message')} placeholder="Tell us about your AC, the issue, or what you have in mind…" rows={4} value={values.message} onChange={(e) => change('message', e.target.value)} maxLength={3000} required />{error('message')}</div>
            <div className="form-honeypot" aria-hidden="true"><label htmlFor="enquiry-website">Leave this field empty</label><input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => change('website', e.target.value)} /></div>
            <Button type="submit" className="submit-button" disabled={status === 'sending'}>{status === 'sending' ? <><LoaderCircle className="loading-spinner" size={17} />Submitting Enquiry</> : <>Submit Enquiry <ArrowUpRight size={18} /></>}</Button>
          </fieldset>
          <div ref={statusRef} className={`form-feedback ${status === 'error' || status === 'success' ? `is-${status}` : ''}`} tabIndex={-1} role="status" aria-live="polite" aria-atomic="true">{feedback && <>{status === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}<p>{feedback}</p></>}</div>
          <p className="form-privacy">Your details are used to respond to your enquiry.</p>
        </form>
      </div>
      {company.address && company.mapEmbedUrl && <div className="container contact-map"><iframe title="Selvam Enterprises business location" src={company.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>}
    </section>
  )
}
