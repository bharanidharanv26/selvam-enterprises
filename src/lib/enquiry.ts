import { company, serviceNames } from '../config/company'

export type EnquiryValues = { name: string; phone: string; email: string; service: string; message: string; website: string }
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name (at least 2 characters).'
  else if (values.name.trim().length > 100) errors.name = 'Please keep your name to 100 characters or fewer.'
  const digits = values.phone.replace(/\D/g, '')
  if (!/^[+\d\s().-]+$/.test(values.phone) || digits.length < 10 || digits.length > 15) errors.phone = 'Enter a valid phone number with 10–15 digits.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) || values.email.length > 254) errors.email = 'Please enter a valid email address.'
  if (!(serviceNames as readonly string[]).includes(values.service)) errors.service = 'Please select a service or internship enquiry.'
  if (values.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).'
  else if (values.message.length > 3000) errors.message = 'Please keep your message to 3,000 characters or fewer.'
  return errors
}

export async function sendEnquiry(values: EnquiryValues, signal: AbortSignal) {
  if (!company.enquiryEndpoint) throw new Error('Online enquiries are not connected yet. Your message has not been sent. Please use the contact details shown here once they are available.')
  const response = await fetch(company.enquiryEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...values, name: values.name.trim(), email: values.email.trim(), message: values.message.trim(), source: 'selvam-enterprises-website' }),
    signal,
  })
  if (!response.ok) throw new Error('We could not submit your enquiry. Please try again. Your entered details have been kept.')
  const result: unknown = await response.json().catch(() => null)
  // A 200 response alone is not proof that the backend accepted an enquiry.
  if (!result || typeof result !== 'object' || !('success' in result) || result.success !== true) throw new Error('The service did not confirm your enquiry. Please try again or use the contact details shown here.')
}
