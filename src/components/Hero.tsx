import { ArrowUpRight, Phone } from 'lucide-react'
import { Button } from './ui/button'
import { ACVisual } from './3d/ACVisual'
import { company } from '../config/company'

export function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="container hero-main">
          <div className="hero-copy">
            <div className="eyebrow hero-enter">SELVAM ENTERPRISES · CHENNAI</div>
            <h1 id="hero-title" className="hero-enter hero-delay-1">Complete<br /><span>air conditioning.</span></h1>
            <p className="hero-description hero-enter hero-delay-2">Installation · Service · Maintenance · Repair<br />Authorised Carrier Air Conditioner Service Centre.</p>
            <div className="hero-actions hero-enter hero-delay-3">
              <Button asChild><a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}><Phone size={16} />Call {company.phone}</a></Button>
              <a className="text-link" href="#contact">Enquire <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="hero-product hero-enter hero-delay-2">
            <ACVisual />
          </div>
        </div>
      </section>
      <div className="association-strip">
        <div className="container association-inner">
          <div className="carrier-association">
            <img src="/logo/carrier-logo.webp" alt="Carrier" width="110" height="44" />
            <p>Authorised Carrier<br /><strong>Air Conditioner Service Centre</strong></p>
          </div>
          <a className="brand-enquiry" href="#contact" aria-label="Enquire about LG or Midea air conditioning service">
            <img src="/logo/lg-logo.webp" alt="LG" width="80" height="45" />
            <p>LG &amp; Midea systems<br /><strong>Service support · Enquire <ArrowUpRight size={13} /></strong></p>
          </a>
        </div>
      </div>
    </>
  )
}
