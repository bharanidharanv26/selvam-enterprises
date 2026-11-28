import { useEffect, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { ACModel, type PartGroups } from './ACModel'
import { useMediaQuery } from '../../hooks/useMediaQuery'

type SceneProps = { mode?: 'hero' | 'scroll'; progressRef?: RefObject<number>; onReady: () => void; onError: () => void; onIntroEnd?: () => void }

function SceneContents({ mode = 'hero', progressRef, onReady, onError, onIntroEnd }: SceneProps) {
  const parts = useRef<PartGroups>({})
  const loaded = useRef(false)
  const { camera, size, invalidate, gl } = useThree()

  useEffect(() => {
    camera.position.set(5, 2.6, 14)
    camera.lookAt(0, -.1, 0)
    invalidate()
    const canvas = gl.domElement
    const handleLoss = (event: Event) => { event.preventDefault(); onError() }
    canvas.addEventListener('webglcontextlost', handleLoss)
    return () => { canvas.removeEventListener('webglcontextlost', handleLoss) }
  }, [camera, gl, invalidate, onError])

  useFrame(() => {
    const zoom = mode === 'scroll' ? Math.min(size.height / 6.8, size.width / 9) : Math.min(size.height / 4.05, size.width / 8.2)
    if (Math.abs(camera.zoom - zoom) > .001) { camera.zoom = zoom; camera.updateProjectionMatrix() }
    if (!loaded.current) { loaded.current = true; onReady() }
  }, -1)

  return <>
    <ambientLight intensity={1.2} />
    <directionalLight position={[3, 6, 8]} intensity={3.1} color="#f4f8ff" />
    <directionalLight position={[-6, 1, 3]} intensity={1.8} color="#bcd9ed" />
    <directionalLight position={[2, 4, -5]} intensity={2.4} color="#e3d8c7" />
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 6, 3]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 8, 1]} />
      <Lightformer form="rect" intensity={2} color="#a5c4da" position={[-7, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[6, 8, 1]} />
      <Lightformer form="rect" intensity={2} color="#ffffff" position={[2, 0, 8]} scale={[10, 4, 1]} />
    </Environment>
    <ACModel parts={parts} mode={mode} progressRef={progressRef} onIntroEnd={onIntroEnd} />
    <ContactShadows position={[0, -1.3, 0]} opacity={.28} scale={15} blur={2.8} far={4} resolution={256} frames={1} color="#34536a" />
  </>
}

export default function ACScene(props: SceneProps) {
  const compact = useMediaQuery('(max-width: 767px)')
  return <Canvas orthographic camera={{ position: [5, 2.6, 14], near: .1, far: 80, zoom: 60 }} dpr={compact ? [1, 1.5] : [1, 1.75]} frameloop={props.mode === 'scroll' ? 'always' : 'demand'} gl={{ alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: false }} fallback={null} style={{ pointerEvents: 'none' }}><SceneContents {...props} /></Canvas>
}
