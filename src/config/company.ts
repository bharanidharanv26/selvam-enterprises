type CompanyConfig = {
  name: string; location: string; city: string; region: string; country: string;
  association: string; description: string; contactPerson: string; phone: string; email: string;
  address: string; website: string; whatsappNumber: string; mapEmbedUrl: string;
  logoUrl: string;
}

/** The single source of truth for verified business and contact details. */
export const company: CompanyConfig = {
  name: 'Selvam Enterprises',
  location: 'Chennai, Tamil Nadu, India',
  city: 'Chennai',
  region: 'Tamil Nadu',
  country: 'IN',
  association: 'Authorised Carrier Air Conditioner Service Centre',
  description: 'AC installation, service, maintenance and repair in Chennai. Authorised Carrier Air Conditioner Service Centre.',
  contactPerson: 'Selvakumar',
  phone: '+91 90948 50367',
  email: 'selvamenterprises85@gmail.com',
  address: 'No 13, M.R.K Nagar, Kolapakkam, Chennai - 600128',
  website: '',
  // Web export of the supplied SE PDF; the original artwork is preserved.
  logoUrl: '/logo/selvam-logo.webp',
  // Enquiries open in WhatsApp for this number, ready for the visitor to send.
  whatsappNumber: '919094850367',
  // No verified map embed was supplied in the company profile.
  mapEmbedUrl: '',
}

export const contactDisplay = {
  phone: company.phone,
  email: company.email,
  address: company.address,
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const

export const serviceNames = [
  'Air Conditioner Installation',
  'AC General Service and Maintenance',
  'AC Repair and Troubleshooting',
  'Gas Charging and Leakage Detection',
  'Indoor and Outdoor Unit Repair',
  'AC Spare Parts Replacement',
] as const

export type ServiceName = (typeof serviceNames)[number]
