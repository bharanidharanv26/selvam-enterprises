import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, Scan, Scroll } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { ACVisual } from './ACVisual'
import { ACLabels } from './ACLabels'
import { acParts, getStage, stages, type LabelElements } from './ac-parts'

gsap.registerPlugin(ScrollTrigger)

export function ACExperience() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const compact = useMediaQuery('(max-width: 767px)')
  const shortLandscape = useMediaQuery('(max-height: 500px)')
  const [unavailable, setUnavailable] = useState(false)
  const [stage, setStage] = useState(0)
  const section = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const activeStage = useRef(0)
  const invalidate = useRef<() => void>(() => {})
  const progressBar = useRef<HTMLSpanElement>(null)
  const scrollTrigger = useRef<ScrollTrigger | null>(null)
  const labels = useRef<LabelElements>({ lines: [], dots: [] })
  const isStatic = reducedMotion || unavailable || shortLandscape
  const registerInvalidate = useCallback((callback: () => void) => { invalidate.current = callback; callback() }, [])
  const markUnavailable = useCallback(() => setUnavailable(true), [])

  useEffect(() => {
    if (isStatic) { progress.current = 0; invalidate.current(); return }
    const context = gsap.context(() => {
      const playhead = { value: 0 }
      const tween = gsap.to(playhead, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: () => `top top+=${compact ? 73 : window.innerWidth < 1024 ? 78 : 88}`,
          end: () => `+=${Math.max(1, (section.current?.offsetHeight || 0) - window.innerHeight + (compact ? 73 : window.innerWidth < 1024 ? 78 : 88))}`,
          scrub: .3,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          progress.current = playhead.value
          invalidate.current()
          if (progressBar.current) progressBar.current.style.transform = `scaleX(${playhead.value})`
          const next = getStage(playhead.value)
          if (activeStage.current !== next) { activeStage.current = next; setStage(next) }
        },
      })
      scrollTrigger.current = tween.scrollTrigger || null
    }, section)
    // Font metrics may alter section positions after the first render.
    let disposed = false
    document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; context.revert(); scrollTrigger.current = null }
  }, [isStatic, compact])

  function goToStage(index: number) {
    const trigger = scrollTrigger.current
    if (!trigger) return
    // Explicit stage controls also work without a wheel, swipe, or animated scrolling.
    window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * stages[index].progress, behavior: 'instant' })
  }

  const content = isStatic ? stages[4] : stages[stage]
  return (
    <section id="engineering" className={`engineering-section ${isStatic ? 'is-static' : ''}`} aria-labelledby="engineering-title">
      <div ref={section} className="experience-scroll-track">
        <div className="experience-sticky">
          <div className="container experience-top"><div><div className="eyebrow"><span className="eyebrow-line" />BEYOND THE SURFACE</div><h2 id="engineering-title">Comfort is a science.<br /><span>We care for every part.</span></h2></div><div><p>A closer look at the system behind your comfort.</p><a className="experience-skip" href="#after-engineering">{isStatic ? 'Continue exploring' : 'Skip the experience'} <ArrowDown size={13} /></a></div></div>
          <div className="engineering-stage"><div className="engineering-grid" aria-hidden="true" /><ACVisual mode="experience" progress={progress} onInvalidate={registerInvalidate} onUnavailable={markUnavailable} labelElements={labels} /><ACLabels visible={!isStatic && stage === 3} elements={labels} /><span className="engineering-stage-number">SE / SYSTEM EXPLORATION</span><span className="engineering-model-note">ILLUSTRATIVE SPLIT AC ASSEMBLY</span></div>
          <div className="container experience-bottom"><div className="experience-caption" aria-live="polite" aria-atomic="true"><h3>{content.title}</h3><p>{content.description}</p></div><div className="experience-progress" aria-hidden="true"><span ref={progressBar} /></div><div className="experience-stages" role="group" aria-label="Explore the air conditioner in five stages">{stages.map((item, index) => <button key={item.short} onClick={() => goToStage(index)} aria-current={stage === index ? 'step' : undefined} aria-label={`View stage ${index + 1}: ${item.short}`}><span>0{index + 1}</span><span>{item.short}</span></button>)}<span className="experience-scroll-prompt"><Scroll size={15} strokeWidth={1.3} />SCROLL TO EXPLORE</span></div></div>
        </div>
      </div>
      <div className="container" id="after-engineering"><details className="component-guide"><summary><Scan size={17} strokeWidth={1.3} />Explore the component guide</summary><p className="component-guide-intro">Common split AC components. Layouts vary by model. This guide works without the 3D experience.</p><div className="component-guide-grid">{acParts.map((part, index) => <div key={part.id}><span>0{index + 1}</span><div><h4>{part.name}</h4><p>{part.description}</p></div></div>)}</div></details></div>
    </section>
  )
}
