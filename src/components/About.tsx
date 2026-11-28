import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <SectionHeading eyebrow="SELVAM ENTERPRISES">One focus.<br />Your air conditioning.</SectionHeading>
        <div className="about-copy">
          <p data-reveal>Based in Chennai, Selvam Enterprises specialises in AC installation, maintenance and repair. We are an authorised Carrier Air Conditioner Service Centre.</p>
          <a className="text-link" href="#contact">Talk to us <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
