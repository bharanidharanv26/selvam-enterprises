import { useEffect, useRef, useState } from 'react'
import { ACVisual } from './3d/ACVisual'

const phases = [
  { key: 'assembled', caption: 'Scroll to look inside.' },
  { key: 'apart', caption: 'Every component has a purpose.' },
  { key: 'returning', caption: 'Built to work together.' },
  { key: 'reassembled', caption: 'Every part matters.' },
] as const

export function ACScroll() {
  const track = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const bar = useRef<HTMLSpanElement>(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const element = track.current
      if (!element) return
      const rect = element.getBoundingClientRect()
      const header = document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().height ?? 0
      const scrollable = rect.height - window.innerHeight + header
      const value = scrollable > 0 ? Math.min(1, Math.max(0, (header - rect.top) / scrollable)) : 0
      progress.current = value
      if (bar.current) bar.current.style.transform = `scaleX(${value})`
      const next = value < .12 ? 0 : value < .58 ? 1 : value < .92 ? 2 : 3
      setPhase((current) => current === next ? current : next)
    }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  const current = phases[phase]
  return (
    <section id="inside" className="ac-scroll" data-phase={current.key} aria-labelledby="ac-scroll-title">
      <div ref={track} className="ac-scroll-track">
        <div className="ac-scroll-sticky">
          <div className="container ac-scroll-head">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />INSIDE THE SYSTEM</p>
              <h2 id="ac-scroll-title">Every part matters.</h2>
            </div>
            <p className="ac-scroll-caption">{current.caption}</p>
          </div>
          <div className="ac-scroll-stage">
            <ACVisual mode="scroll" progressRef={progress} />
          </div>
          <div className="container ac-scroll-foot">
            <div className="ac-scroll-progress" aria-hidden="true"><span ref={bar} /></div>
            <p className="ac-scroll-hint">Dismantle · Reassemble · Continue</p>
          </div>
        </div>
      </div>
    </section>
  )
}
