import { AirVent, ArrowUpRight, CircuitBoard, Droplets, Fan, Settings2, Wrench } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import type { ServiceName } from '../config/company'

const services = [
  { name: 'AC Installation', title: 'Installation', description: 'A proper start for your AC system.', icon: AirVent },
  { name: 'AC General Service', title: 'Service & maintenance', description: 'Routine cleaning and essential upkeep.', icon: Fan },
  { name: 'AC Repair', title: 'Repairs', description: 'Fault diagnosis and technical repairs.', icon: Wrench },
  { name: 'Gas Charging & Leakage Detection', title: 'Gas & leak checks', description: 'Leak detection and refrigerant charging.', icon: Droplets },
  { name: 'Indoor & Outdoor Unit Repair', title: 'Indoor & outdoor units', description: 'Care for both sides of your system.', icon: Settings2 },
  { name: 'Spare Parts Replacement', title: 'Spare parts', description: 'Replacement of worn or faulty components.', icon: CircuitBoard },
] satisfies { name: ServiceName; title: string; description: string; icon: typeof AirVent }[]

export function Services({ onSelect }: { onSelect: (service: ServiceName) => void }) {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header-row">
          <SectionHeading eyebrow="OUR SERVICES">Your AC. Covered.</SectionHeading>
          <p className="section-aside" data-reveal>From the first installation to everyday care.</p>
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
