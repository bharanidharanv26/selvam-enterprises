import { Component, Suspense, lazy, useCallback, useEffect, useState, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import type { ScrollProgress } from '../../hooks/useProductScroll'

const ACScene = lazy(() => import('./ACScene'))
let webGLAvailable: boolean | undefined

function supportsWebGL() {
  if (webGLAvailable !== undefined) return webGLAvailable
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    webGLAvailable = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch { webGLAvailable = false }
  return webGLAvailable
}

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError() }
  render() { return this.state.failed ? null : this.props.children }
}

export function ACVisual({ progress, onUnavailable }: { progress: ScrollProgress; onUnavailable: () => void }) {
  const { ref, visible } = useInView<HTMLDivElement>('160px', false)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [supported, setSupported] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!visible || reducedMotion) return
    const available = supportsWebGL()
    setSupported(available)
    if (!available) onUnavailable()
  }, [visible, reducedMotion, onUnavailable])
  useEffect(() => {
    if (!visible) setReady(false)
  }, [visible])

  const fail = useCallback(() => { setSupported(false); setReady(false); onUnavailable() }, [onUnavailable])
  const markReady = useCallback(() => setReady(true), [])
  const showCanvas = visible && supported && !reducedMotion
  return <div ref={ref} className="ac-visual" role="img" aria-label="A three-dimensional split air conditioner. Scroll to separate its cover, filters, cooling coil, blower, motor and frame, then reassemble them.">
    <div className={`ac-fallback ${ready && showCanvas ? 'is-hidden' : ''}`} aria-hidden="true"><img src="/images/ac-product.svg" alt="" width="1000" height="520" fetchPriority="high" /></div>
    {showCanvas && <SceneBoundary onError={fail}><Suspense fallback={null}><div className={`ac-canvas ${ready ? 'is-ready' : ''}`} aria-hidden="true"><ACScene progress={progress} onReady={markReady} onError={fail} /></div></Suspense></SceneBoundary>}
  </div>
}
