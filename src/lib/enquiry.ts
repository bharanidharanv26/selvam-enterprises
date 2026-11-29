import { company, serviceNames } from '../config/company'

export type EnquiryValues = { name: string; phone: string; email: string; service: string; message: string; website: string }
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name (at least 2 characters).'
  else if (values.name.trim().length > 100) errors.name = 'Please keep your name to 100 characters or fewer.'
  const digits = values.phone.replace(/\D/g, '')
  if (!/^[+\d\s().-]+$/.test(values.phone) || digits.length < 10 || digits.length > 15) errors.phone = 'Enter a valid phone number with 10–15 digits.'
  const email = values.email.trim()
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)) errors.email = 'Please enter a valid email address.'
  if (!(serviceNames as readonly string[]).includes(values.service)) errors.service = 'Please select a service.'
  if (values.message.length > 3000) errors.message = 'Please keep your message to 3,000 characters or fewer.'
  return errors
}

export function buildEnquiryMessage(values: EnquiryValues) {
  const email = values.email.trim()
  const message = values.message.trim()
  return [
    'New enquiry — Selvam Enterprises',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Service: ${values.service}`,
    ...(email ? [`Email: ${email}`] : []),
    ...(message ? ['', `Message: ${message}`] : []),
  ].join('\n')
}

export function buildWhatsAppUrl(values: EnquiryValues) {
  const number = company.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(buildEnquiryMessage(values))}`
}
