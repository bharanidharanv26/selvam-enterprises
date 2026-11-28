import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useInView } from '../../hooks/useInView'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import type { LabelElements, ProgressRef } from './ac-parts'

const ACScene = lazy(() => import('./ACScene'))
let webGLAvailable: boolean | undefined

function supportsWebGL() {
  if (webGLAvailable !== undefined) return webGLAvailable
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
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

type ACVisualProps = {
  mode: 'hero' | 'experience'
  progress?: ProgressRef
  onInvalidate?: (invalidate: () => void) => void
  onUnavailable?: () => void
  labelElements?: RefObject<LabelElements>
}

export function ACVisual({ mode, progress, onInvalidate, onUnavailable, labelElements }: ACVisualProps) {
  const { ref, visible } = useInView<HTMLDivElement>('300px')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [supported, setSupported] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  const still = useRef(0)
  useEffect(() => {
    if (!visible || reducedMotion) return
    const support = supportsWebGL()
    setSupported(support)
    if (!support) onUnavailable?.()
  }, [visible, reducedMotion, onUnavailable])

  const fail = useCallback(() => { setSupported(false); setReady(false); onUnavailable?.() }, [onUnavailable])
  const markReady = useCallback(() => setReady(true), [])
  const showCanvas = visible && supported && !reducedMotion
  return <div ref={ref} className={`ac-visual ac-visual-${mode}`} role="img" aria-label={mode === 'hero' ? 'A realistic, three-dimensional wall-mounted split air conditioner' : 'A scroll-controlled split air conditioner separating into nine individually modelled engineering assemblies'}>
    <div className={`ac-fallback ${ready && showCanvas ? 'is-hidden' : ''}`} aria-hidden="true"><img src="/images/ac-product.svg" alt="" width="1000" height="520" fetchPriority={mode === 'hero' ? 'high' : 'auto'} />{mode === 'experience' && (supported === false || reducedMotion) && <span className="ac-fallback-note">Static product view · Explore every component in the guide below</span>}</div>
    {showCanvas && <SceneBoundary onError={fail}><Suspense fallback={null}><div className={`ac-canvas ${ready ? 'is-ready' : ''}`} aria-hidden="true"><ACScene mode={mode} progress={progress || still} onReady={markReady} onInvalidate={onInvalidate} onError={fail} labelElements={labelElements} /></div></Suspense></SceneBoundary>}
  </div>
}
