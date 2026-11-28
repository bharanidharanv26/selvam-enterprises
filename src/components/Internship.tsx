import { ArrowUpRight, Check, GraduationCap } from 'lucide-react'
import { Button } from './ui/button'
import { SectionHeading } from './SectionHeading'
import type { ServiceName } from '../config/company'

const topics = ['AC installation and demonstration', 'AC servicing and maintenance', 'Electrical and wiring basics for AC systems', 'Troubleshooting and fault identification', 'Practical field training', 'Customer service and technical support']

export function Internship({ onSelect }: { onSelect: (service: ServiceName) => void }) {
  return <section id="internship" className="section internship-section"><div className="container internship-grid"><div className="internship-copy"><SectionHeading eyebrow="FOR THE NEXT GENERATION">Learn Through<br />Practical Experience</SectionHeading><p data-reveal>Explore practical exposure to air conditioning installation, servicing, maintenance and technical troubleshooting.</p><Button asChild className="internship-button"><a href="#contact" onClick={() => onSelect('Internship enquiry')}>Enquire About Internship <ArrowUpRight size={18} /></a></Button></div><div className="training-panel" data-reveal><div className="training-panel-head"><GraduationCap size={30} strokeWidth={1.3} /><div><span className="eyebrow">LEARNING IN PRACTICE</span><h3>From understanding to doing.</h3></div></div><ul>{topics.map((topic) => <li key={topic}><Check size={15} />{topic}</li>)}</ul><div className="training-note"><span className="status-dot" /><p>For students curious about the technical side of comfort.</p></div></div></div></section>
}
