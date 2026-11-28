import { ArrowDown, ArrowUpRight, MapPin, BadgeCheck, Wind } from 'lucide-react'
import { Button } from './ui/button'
import { ACVisual } from './3d/ACVisual'
import { company } from '../config/company'

export function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="container hero-main">
          <div className="hero-copy">
            <div className="eyebrow hero-enter"><span className="status-dot" />AIR CONDITIONING SPECIALISTS <span className="eyebrow-divider">/</span> CHENNAI</div>
            <h1 id="hero-title" className="hero-enter hero-delay-1">Comfort Starts<br />With <span>Expert Care.</span></h1>
            <p className="hero-description hero-enter hero-delay-2">Professional air conditioning installation, servicing, maintenance and repair solutions for reliable indoor comfort.</p>
            <div className="hero-actions hero-enter hero-delay-3"><Button asChild><a href="#services">Explore Our Services <ArrowUpRight size={18} /></a></Button><a className="text-link" href="#contact">Contact Us <ArrowUpRight size={17} /></a></div>
            <div className="hero-location hero-enter hero-delay-3"><MapPin size={15} strokeWidth={1.5} /><span>Dedicated AC care. Right here in Chennai.</span></div>
          </div>
          <div className="hero-product hero-enter hero-delay-2">
            <div className="product-corner product-corner-tl" /><div className="product-corner product-corner-br" />
            <div className="product-topline"><span>PRECISION. PERFORMANCE. COMFORT.</span><span>01 / AC</span></div>
            <div className="product-orbit product-orbit-outer" /><div className="product-orbit product-orbit-inner" />
            <div className="product-cross cross-one" aria-hidden="true">+</div><div className="product-cross cross-two" aria-hidden="true">+</div>
            <ACVisual mode="hero" />
            <div className="product-caption"><span className="product-caption-line" /><div><span className="eyebrow">COMFORT, CONSIDERED.</span><p>Care for the system. Comfort for your space.</p></div></div>
            <span className="product-side-note">THE ART OF AIR CONDITIONING</span>
          </div>
        </div>
        <div className="container hero-bottom"><a href="#about" className="scroll-link"><span><ArrowDown size={15} /></span>Discover the difference</a><p>Technical expertise. A thoughtful approach.</p><span className="hero-index">SCROLL TO EXPLORE — 01</span></div>
      </section>
      <div className="association-strip">
        <div className="container association-inner">
          <div className="carrier-association"><span className="carrier-name">Carrier</span><div><span className="eyebrow">AUTHORISED SERVICE CENTRE</span><p>Carrier Air Conditioning</p></div><BadgeCheck size={24} strokeWidth={1.4} aria-label={company.association} /></div>
          <div className="association-detail"><Wind size={21} strokeWidth={1.4} /><span>Exclusively air conditioning.</span></div>
          <div className="association-detail"><MapPin size={20} strokeWidth={1.4} /><span>Based in Chennai, Tamil Nadu.</span></div>
        </div>
      </div>
    </>
  )
}
