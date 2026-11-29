import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { Group, MathUtils } from 'three'
import { ACModel, type PartGroups } from './ACModel'
import { getPartSeparation } from './ac-parts'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import type { ScrollProgress } from '../../hooks/useProductScroll'

type SceneProps = { progress: ScrollProgress; onReady: () => void; onError: () => void }

function SceneContents({ progress, onReady, onError }: SceneProps) {
  const parts = useRef<PartGroups>({})
  const shadow = useRef<Group>(null)
  const displayed = useRef(progress.current)
  const loaded = useRef(false)
  const { camera, size, invalidate, gl } = useThree()

  useEffect(() => {
    camera.position.set(6.5, 3.1, 16)
    camera.lookAt(0, -.05, 0)
    invalidate()
    const unsubscribe = progress.subscribe(invalidate)
    const canvas = gl.domElement
    const handleLoss = (event: Event) => { event.preventDefault(); onError() }
    canvas.addEventListener('webglcontextlost', handleLoss)
    return () => { unsubscribe(); canvas.removeEventListener('webglcontextlost', handleLoss) }
  }, [camera, gl, invalidate, onError, progress])

  useFrame((_, delta) => {
    // A short, interruptible catch-up removes wheel stepping without scroll-jacking.
    const distance = progress.current - displayed.current
    displayed.current = Math.abs(distance) < .0001
      ? progress.current
      : MathUtils.damp(displayed.current, progress.current, 14, Math.min(delta, .05))
    if (displayed.current !== progress.current) invalidate()

    const separation = getPartSeparation('cover', displayed.current)
    const assembledZoom = Math.min(size.height / 3.7, size.width / 7.7)
    const explodedZoom = Math.min(size.height / 7.4, size.width / 9.7)
    const zoom = MathUtils.lerp(assembledZoom, explodedZoom, separation)
    if (Math.abs(camera.zoom - zoom) > .001) { camera.zoom = zoom; camera.updateProjectionMatrix() }
    if (shadow.current) shadow.current.position.y = MathUtils.lerp(-1.26, -3.12, separation)
    if (!loaded.current) { loaded.current = true; onReady() }
  }, -3)

  return <>
    <ambientLight intensity={.75} />
    <directionalLight position={[-3, 6, 8]} intensity={2.6} color="#fffaf0" />
    <directionalLight position={[6, 2, 3]} intensity={1.25} color="#d6e6ed" />
    <directionalLight position={[1, 5, -6]} intensity={2} color="#ffffff" />
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 6, 3]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 5, 1]} />
      <Lightformer form="rect" intensity={2} color="#b9cbd0" position={[-7, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[5, 7, 1]} />
      <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[2, 1, 8]} scale={[10, 2, 1]} />
    </Environment>
    <ACModel parts={parts} progressRef={displayed} />
    <ContactShadows ref={shadow} position={[0, -1.26, 0]} opacity={.3} scale={14} blur={2.5} far={5} resolution={256} color="#425e57" />
  </>
}

export default function ACScene(props: SceneProps) {
  const compact = useMediaQuery('(max-width: 767px)')
  return <Canvas orthographic camera={{ position: [6.5, 3.1, 16], near: .1, far: 80, zoom: 60 }} dpr={compact ? [1, 1.25] : [1, 1.5]} frameloop="demand" gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} fallback={null} style={{ pointerEvents: 'none' }}><SceneContents {...props} /></Canvas>
}
