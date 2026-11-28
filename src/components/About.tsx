import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <SectionHeading eyebrow="ABOUT US">One focus.<br />Your air conditioning.</SectionHeading>
        <div className="about-copy">
          <p data-reveal>Selvam Enterprises is an air conditioning service and maintenance company based in Chennai. We provide professional installation, general servicing, maintenance, repair and technical troubleshooting for LG, Carrier and Midea systems.</p>
          <p data-reveal>Our focus is dependable service support, quality workmanship and customer satisfaction.</p>
          <a className="text-link" href="#contact">Talk to us <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
