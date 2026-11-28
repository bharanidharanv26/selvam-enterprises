/** The single source of truth for verified business and contact details. */
export const company = {
  name: 'Selvam Enterprises',
  location: 'Chennai, Tamil Nadu, India',
  city: 'Chennai',
  region: 'Tamil Nadu',
  country: 'IN',
  association: 'Authorised Carrier Air Conditioner Service Centre',
  description: 'Air conditioning installation, service, maintenance and repair in Chennai.',
  // Add real values here. Empty values deliberately display editable placeholders.
  phone: '',
  email: '',
  address: '',
  website: '',
  // Supply the complete international number (for example, country code + number).
  // Leave empty to hide the WhatsApp link, even if the phone field is configured.
  whatsappNumber: '',
  // Set only after confirming the full business address. Use a Google Maps embed URL.
  mapEmbedUrl: '',
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim() || '',
} as const

export const contactDisplay = {
  phone: company.phone || '[ADD PHONE NUMBER]',
  email: company.email || '[ADD EMAIL ADDRESS]',
  address: company.address || '[ADD FULL BUSINESS ADDRESS]',
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Process', href: '#process' },
  { label: 'Internship', href: '#internship' },
  { label: 'Contact', href: '#contact' },
] as const

export const serviceNames = [
  'AC Installation',
  'AC General Service',
  'AC Repair',
  'Gas Charging & Leakage Detection',
  'Indoor & Outdoor Unit Repair',
  'Spare Parts Replacement',
  'Internship enquiry',
] as const

export type ServiceName = (typeof serviceNames)[number]
