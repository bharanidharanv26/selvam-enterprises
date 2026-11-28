import { useEffect } from 'react'

/** Restore native fragment navigation after React and local fonts create the layout. */
export function useHashNavigation() {
  useEffect(() => {
    let cancelled = false
    let firstFrame = 0
    let secondFrame = 0

    function navigate(initial = false) {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
      firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          if (cancelled || !window.location.hash) return
          let id: string
          try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
          const target = document.getElementById(id)
          const instant = initial || window.matchMedia('(prefers-reduced-motion: reduce)').matches
          target?.scrollIntoView({ block: 'start', behavior: instant ? 'instant' : 'smooth' })
        })
      })
    }

    const onHashChange = () => navigate()
    window.addEventListener('hashchange', onHashChange)
    document.fonts.ready.then(() => { if (!cancelled) navigate(true) })
    return () => {
      cancelled = true
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])
}
