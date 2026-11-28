import { company } from '../config/company'

export function SEO() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: company.name,
    description: company.description,
    areaServed: { '@type': 'City', name: company.city },
    address: { '@type': 'PostalAddress', addressLocality: company.city, addressRegion: company.region, addressCountry: company.country, ...(company.address ? { streetAddress: company.address } : {}) },
    ...(company.phone ? { telephone: company.phone } : {}),
    ...(company.email ? { email: company.email } : {}),
    ...(company.website ? { url: company.website } : {}),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Air conditioning services', itemListElement: ['Air Conditioner Installation', 'AC General Service and Maintenance', 'AC Repair and Troubleshooting', 'Gas Charging and Leakage Detection', 'Indoor and Outdoor Unit Repair', 'AC Spare Parts Replacement'].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) },
  }
  return <>{company.website && <link rel="canonical" href={company.website} />}<script type="application/ld+json">{JSON.stringify(data).replace(/</g, '\\u003c')}</script></>
}
