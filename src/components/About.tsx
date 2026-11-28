import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-visual" data-reveal>
          <div className="about-image-wrap"><img src="/images/ac-installation.svg" alt="Technical illustration of a split air conditioner, its outdoor unit and refrigerant connections" width="760" height="820" loading="lazy" /></div>
          <span className="image-index">SE / TECHNICAL SERVICES</span>
          <div className="about-image-caption"><span className="small-cross">+</span><span>One focus.<br /><strong>Your cooling comfort.</strong></span><span className="caption-number">01</span></div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="BUILT AROUND YOUR COMFORT">About Selvam<br />Enterprises</SectionHeading>
          <p className="about-lead" data-reveal>Good air conditioning starts with the right care.</p>
          <p data-reveal>Selvam Enterprises is an air conditioning service and maintenance company based in Chennai, providing solutions for AC installation, servicing, maintenance and repair.</p>
          <p data-reveal>With a focus on air conditioning systems, the company works to support customers through technical service, maintenance and troubleshooting requirements.</p>
          <div className="about-association" data-reveal><BadgeCheck size={25} strokeWidth={1.4} /><p>An authorised <strong>Carrier Air Conditioner<br className="desktop-break" /> Service Centre.</strong></p></div>
          <a className="text-link" href="#services">Discover what we do <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
