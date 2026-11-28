import { AirVent, ArrowUpRight, CircuitBoard, Droplets, Fan, Settings2, Wrench } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { ServiceName } from '../config/company'

const services = [
  { name: 'Air Conditioner Installation', title: 'Air conditioner installation', description: 'Installation and setup with basic operational checks.', icon: AirVent },
  { name: 'AC General Service and Maintenance', title: 'General service & maintenance', description: 'Routine cleaning, inspection and maintenance.', icon: Fan },
  { name: 'AC Repair and Troubleshooting', title: 'Repair & troubleshooting', description: 'Fault identification and repair support.', icon: Wrench },
  { name: 'Gas Charging and Leakage Detection', title: 'Gas charging & leak detection', description: 'Leak inspection and refrigerant charging.', icon: Droplets },
  { name: 'Indoor and Outdoor Unit Repair', title: 'Indoor & outdoor unit repair', description: 'Inspection and repair for both units.', icon: Settings2 },
  { name: 'AC Spare Parts Replacement', title: 'Spare parts replacement', description: 'Replacement of required components.', icon: CircuitBoard },
] satisfies { name: ServiceName; title: string; description: string; icon: typeof AirVent }[]

export function Services({ onSelect }: { onSelect: (service: ServiceName) => void }) {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header-row">
          <SectionHeading eyebrow="OUR SERVICES">Complete air conditioning solutions.</SectionHeading>
          <p className="section-aside" data-reveal>Installation, service, maintenance and repair.</p>
        </div>
        <div className="services-grid">
          {services.map(({ name, title, description, icon: Icon }) => (
            <a key={name} href="#contact" className="service-card" onClick={() => onSelect(name)} data-reveal aria-label={`Enquire about ${name}`}>
              <Icon className="service-icon" size={27} strokeWidth={1.3} />
              <span className="service-arrow"><ArrowUpRight size={17} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
