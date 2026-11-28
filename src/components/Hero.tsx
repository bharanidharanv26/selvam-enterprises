import { ArrowUpRight } from 'lucide-react'
import { Button } from './ui/button'
import { ACVisual } from './3d/ACVisual'

export function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="container hero-main">
          <div className="hero-copy">
            <div className="eyebrow hero-enter">AIR CONDITIONING · CHENNAI</div>
            <h1 id="hero-title" className="hero-enter hero-delay-1">Expert care.<br /><span>Everyday comfort.</span></h1>
            <p className="hero-description hero-enter hero-delay-2">AC installation, service and repair.<br />The care your comfort depends on.</p>
            <div className="hero-actions hero-enter hero-delay-3">
              <Button asChild><a href="#contact">Get in touch <ArrowUpRight size={17} /></a></Button>
              <a className="text-link" href="#services">Explore services <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="hero-product hero-enter hero-delay-2">
            <ACVisual mode="hero" />
          </div>
        </div>
      </section>
      <div className="association-strip">
        <div className="container association-inner">
          <div className="carrier-association">
            <img src="/logo/carrier-logo.webp" alt="Carrier" width="110" height="44" />
            <p>Authorised Carrier<br /><strong>AC Service Centre</strong></p>
          </div>
          <a className="brand-enquiry" href="#contact" aria-label="Enquire about an LG air conditioner">
            <img src="/logo/lg-logo.webp" alt="LG" width="80" height="45" />
            <p>Have an LG AC?<br /><strong>Make an enquiry <ArrowUpRight size={13} /></strong></p>
          </a>
        </div>
      </div>
    </>
  )
}
