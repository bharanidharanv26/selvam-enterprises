import { Component, Suspense, lazy, useCallback, useEffect, useState, type ReactNode, type RefObject } from 'react'
import { useInView } from '../../hooks/useInView'
import { useMediaQuery } from '../../hooks/useMediaQuery'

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

export function ACVisual({ mode = 'hero', progressRef }: { mode?: 'hero' | 'scroll'; progressRef?: RefObject<number> }) {
  const { ref, visible } = useInView<HTMLDivElement>(mode === 'scroll' ? '120px' : '300px', mode !== 'scroll')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [supported, setSupported] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  useEffect(() => {
    if (!visible || reducedMotion) return
    setSupported(supportsWebGL())
  }, [visible, reducedMotion])
  useEffect(() => {
    if (!visible) { setReady(false); setIntroDone(false) }
  }, [visible])

  const fail = useCallback(() => { setSupported(false); setReady(false); setIntroDone(false) }, [])
  const markReady = useCallback(() => setReady(true), [])
  const markIntroDone = useCallback(() => setIntroDone(true), [])
  const showCanvas = visible && supported && !reducedMotion
  const intro = mode === 'hero' && ready && !introDone
  return <div ref={ref} className={`ac-visual ac-visual-${mode}`} role="img" aria-label="A realistic, three-dimensional wall-mounted split air conditioner">
    <div className={`ac-fallback ${ready && showCanvas ? 'is-hidden' : ''}`} aria-hidden="true"><img src="/images/ac-product.svg" alt="" width="1000" height="520" fetchPriority="high" /></div>
    {showCanvas && <SceneBoundary onError={fail}><Suspense fallback={null}><div className={`ac-canvas ${ready ? 'is-ready' : ''} ${intro ? 'is-intro' : ''}`} aria-hidden="true"><ACScene mode={mode} progressRef={progressRef} onReady={markReady} onError={fail} onIntroEnd={markIntroDone} /></div></Suspense></SceneBoundary>}
  </div>
}
