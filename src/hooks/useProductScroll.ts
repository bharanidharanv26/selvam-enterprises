import { useEffect, useRef, useState } from 'react'

/** A small external signal keeps scroll updates out of React's render loop. */
export type ScrollProgress = {
  current: number
  set: (value: number) => void
  subscribe: (listener: () => void) => () => void
}

function createProgress(): ScrollProgress {
  const listeners = new Set<() => void>()
  return {
    current: 0,
    set(value) {
      if (this.current === value) return
      this.current = value
      listeners.forEach((listener) => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
  }
}

const productPhases = ['assembled', 'apart', 'returning', 'reassembled'] as const

export function useProductScroll(enabled: boolean) {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [progress] = useState(createProgress)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (!enabled) {
      progress.set(0)
      setPhase(0)
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      if (!track.current || !stage.current) return
      const rect = track.current.getBoundingClientRect()
      const header = parseFloat(getComputedStyle(track.current).paddingTop)
      const travel = rect.height - stage.current.offsetHeight - header
      const value = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0
      progress.set(value)
      const next = value < .12 ? 0 : value < .6 ? 1 : value < .94 ? 2 : 3
      setPhase((current) => current === next ? current : next)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    if (track.current) observer.observe(track.current)
    if (stage.current) observer.observe(stage.current)
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [enabled, progress])

  return { track, stage, progress, phase: productPhases[phase] }
}
