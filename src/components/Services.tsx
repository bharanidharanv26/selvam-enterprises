import { AirVent, ArrowUpRight, CircuitBoard, Droplets, Fan, Settings2, Wrench } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { ServiceName } from '../config/company'

const services = [
  { name: 'AC Installation', description: 'Professional installation support for air conditioning systems.', icon: AirVent, label: 'A considered start.' },
  { name: 'AC General Service', description: 'Routine cleaning and maintenance to support reliable AC performance.', icon: Fan, label: 'Keep comfort consistent.' },
  { name: 'AC Repair', description: 'Troubleshooting and repair support for air conditioning issues.', icon: Wrench, label: 'Get to the root of the issue.' },
  { name: 'Gas Charging & Leakage Detection', description: 'Inspection for refrigerant leakage and appropriate gas charging service.', icon: Droplets, label: 'Attention where it matters.' },
  { name: 'Indoor & Outdoor Unit Repair', description: 'Technical inspection and repair of indoor and outdoor AC units.', icon: Settings2, label: 'Care for the complete system.' },
  { name: 'Spare Parts Replacement', description: 'Replacement of required air conditioner components and spare parts.', icon: CircuitBoard, label: 'The right component care.' },
] satisfies { name: ServiceName; description: string; icon: typeof AirVent; label: string }[]

export function Services({ onSelect }: { onSelect: (service: ServiceName) => void }) {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header-row"><SectionHeading eyebrow="OUR EXPERTISE">Complete Air<br />Conditioning Solutions</SectionHeading><p className="section-aside" data-reveal>From installation to maintenance and repair, we support your air conditioning requirements.</p></div>
        <div className="services-grid">
          {services.map(({ name, description, icon: Icon, label }, index) => (
            <a key={name} href="#contact" className="service-card" onClick={() => onSelect(name)} data-reveal aria-label={`Enquire about ${name}`}>
              <div className="service-card-top"><Icon size={32} strokeWidth={1.25} /><span>0{index + 1}</span></div>
              <h3>{name}</h3><p>{description}</p>
              <div className="service-card-bottom"><span>{label}</span><span className="service-arrow"><ArrowUpRight size={18} /></span></div>
            </a>
          ))}
        </div>
        <div className="services-note"><span className="status-dot" /><p>One specialist. Complete attention to your AC.</p><a href="#contact" className="text-link">Tell us what you need <ArrowUpRight size={16} /></a></div>
      </div>
    </section>
  )
}
