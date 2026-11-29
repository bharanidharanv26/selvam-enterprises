import { useCallback, useState } from 'react'
import { ArrowUpRight, Phone, ShieldCheck } from 'lucide-react'
import { Button } from './ui/button'
import { ACVisual } from './3d/ACVisual'
import { company } from '../config/company'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useProductScroll } from '../hooks/useProductScroll'
import mideaLogo from '../../details/midea.png'

export function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [unavailable, setUnavailable] = useState(false)
  const staticView = reducedMotion || unavailable
  const { track, stage, progress, phase } = useProductScroll(!staticView)
  const showFallback = useCallback(() => setUnavailable(true), [])

  return (
    <>
      <section ref={track} id="home" className="hero" data-phase={phase} data-static={staticView} aria-labelledby="hero-title">
        <div ref={stage} className="hero-sticky">
          <div className="container hero-main">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" />AC SPECIALISTS · CHENNAI</div>
              <h1 id="hero-title">Comfort in<br /><span>every detail.</span></h1>
              <p className="hero-description">Installation, maintenance and repair.<br />Complete air conditioning care for your home and business.</p>
              <div className="hero-actions">
                <Button asChild><a href="#contact">Book a service <ArrowUpRight size={17} /></a></Button>
                <a className="text-link" href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}><Phone size={15} />Call us</a>
              </div>
              <p className="hero-assurance"><ShieldCheck size={17} /><span>Authorised Carrier<br /><strong>Air Conditioner Service Centre</strong></span></p>
            </div>
            <div className="hero-product">
              <div className="product-heading"><span>INSIDE YOUR COMFORT</span><span className="product-type">SPLIT AC / INDOOR UNIT</span></div>
              <div className="product-stage">
                <ACVisual progress={progress} onUnavailable={showFallback} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="association-strip">
        <div className="container association-inner">
          <div className="carrier-association">
            <img src="/logo/carrier-logo.webp" alt="Carrier" width="110" height="44" />
            <p>Authorised Carrier<br /><strong>Air Conditioner Service Centre</strong></p>
          </div>
          <a className="brand-enquiry" href="#contact" aria-label="Enquire about LG air conditioning service">
            <img src="/logo/lg-logo.webp" alt="LG" width="80" height="45" />
            <p>LG systems<br /><strong>Service support · Enquire <ArrowUpRight size={13} /></strong></p>
          </a>
          <a className="brand-enquiry" href="#contact" aria-label="Enquire about Midea air conditioning service">
            <img className="midea-logo" src={mideaLogo} alt="Midea" width="104" height="42" />
            <p>Midea systems<br /><strong>Service support · Enquire <ArrowUpRight size={13} /></strong></p>
          </a>
        </div>
      </div>
    </>
  )
}
