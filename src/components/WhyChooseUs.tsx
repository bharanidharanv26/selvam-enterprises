import { AirVent, BadgeCheck, Focus, HeartHandshake, ScanLine, Settings2 } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const reasons = [
  { icon: Focus, title: 'A dedicated AC focus', text: 'Technical service centred on air conditioning systems.' },
  { icon: Settings2, title: 'Care through every stage', text: 'Support for installation, servicing and ongoing maintenance.' },
  { icon: ScanLine, title: 'A closer look at the issue', text: 'Troubleshooting and fault identification to inform the work.' },
  { icon: AirVent, title: 'The complete system', text: 'Attention to both indoor and outdoor air conditioner units.' },
  { icon: HeartHandshake, title: 'Your requirements first', text: 'A customer-focused approach to understanding your AC needs.' },
  { icon: BadgeCheck, title: 'Carrier association', text: 'Authorised Carrier Air Conditioner Service Centre.' },
]

export function WhyChooseUs() {
  return <section className="section why-section" aria-labelledby="why-title"><div className="container why-grid"><div className="why-intro"><SectionHeading eyebrow="THE SELVAM APPROACH"><span id="why-title">Focused on Your<br />Cooling Comfort</span></SectionHeading><p data-reveal>Thoughtful service is in the details. We bring a focused approach to the systems that make your spaces comfortable.</p><div className="why-statement" data-reveal><span>OUR FOCUS</span><strong>Air conditioning.<br />Inside and out.</strong><div className="technical-rule"><i /><i /><i /><i /><i /></div></div></div><div className="reasons-grid">{reasons.map(({ icon: Icon, title, text }) => <div className="reason" key={title} data-reveal><Icon size={25} strokeWidth={1.3} /><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
}
