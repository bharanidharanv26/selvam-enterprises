import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const steps = [
  { title: 'Understand Your Requirement', text: 'Understand your AC service or installation needs.' },
  { title: 'Inspect the AC Unit', text: 'Check the system and identify the issue or required service.' },
  { title: 'Identify the Solution', text: 'Determine the necessary maintenance, repair or installation work.' },
  { title: 'Perform the Service', text: 'Carry out the relevant technical work.' },
  { title: 'Final Inspection', text: 'Check the system after the work and explain the service performed.' },
]

export function ServiceProcess() {
  return <section id="process" className="section process-section"><div className="container"><div className="section-header-row"><SectionHeading eyebrow="HOW WE WORK">A Clear Approach<br />to Better AC Care</SectionHeading><a className="text-link" href="#contact" data-reveal>Start a conversation <ArrowUpRight size={17} /></a></div><ol className="process-timeline">{steps.map(({ title, text }, index) => <li key={title} data-reveal><div className="process-marker"><span>0{index + 1}</span><i /></div><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>
}
