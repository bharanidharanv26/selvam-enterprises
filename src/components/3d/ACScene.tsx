import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { ACModel, type PartGroups } from './ACModel'
import { acParts, getPartSeparation, type LabelElements, type ProgressRef } from './ac-parts'
import { useMediaQuery } from '../../hooks/useMediaQuery'

type SceneProps = { mode: 'hero' | 'experience'; progress: ProgressRef; onReady: () => void; onInvalidate?: (invalidate: () => void) => void; onError: () => void; labelElements?: RefObject<LabelElements> }

function SceneContents({ mode, progress, onReady, onInvalidate, onError, labelElements }: SceneProps) {
  const parts = useRef<PartGroups>({})
  const loaded = useRef(false)
  const { camera, size, invalidate, gl } = useThree()
  const vectors = useMemo(() => acParts.map(() => new THREE.Vector3()), [])

  useEffect(() => {
    camera.position.set(mode === 'hero' ? 5 : 4.2, mode === 'hero' ? 2.6 : 2.7, 14)
    camera.lookAt(0, mode === 'hero' ? -.1 : .05, 0)
    invalidate()
    onInvalidate?.(invalidate)
    const canvas = gl.domElement
    const handleLoss = (event: Event) => { event.preventDefault(); onError() }
    canvas.addEventListener('webglcontextlost', handleLoss)
    return () => { canvas.removeEventListener('webglcontextlost', handleLoss); onInvalidate?.(() => {}) }
  }, [camera, gl, invalidate, mode, onInvalidate, onError])

  useFrame(() => {
    const spread = getPartSeparation('cover', progress.current)
    const height = mode === 'hero' ? 4.05 : THREE.MathUtils.lerp(3.6, 7.1, spread)
    const width = mode === 'hero' ? 8.2 : THREE.MathUtils.lerp(9.3, 12.2, spread)
    const zoom = Math.min(size.height / height, size.width / width)
    if (Math.abs(camera.zoom - zoom) > .001) { camera.zoom = zoom; camera.updateProjectionMatrix() }
    if (!loaded.current) { loaded.current = true; onReady() }

    if (labelElements && size.width >= 768 && progress.current > .5 && progress.current < .8) {
      // Matrix updates happen here, before projection and renderer.render, to avoid a frame of lag.
      acParts.forEach((part, index) => {
        const group = parts.current[part.id]
        if (!group) return
        group.updateWorldMatrix(true, false)
        group.getWorldPosition(vectors[index])
        vectors[index].project(camera)
        const x = (vectors[index].x * .5 + .5) * size.width
        const y = (-vectors[index].y * .5 + .5) * size.height
        const labelWidth = Math.min(size.width * .15, size.width < 1200 ? 140 : 168)
        const inset = size.width < 1024 ? 0 : 16
        const startX = part.side === 'left' ? inset + labelWidth + 5 : size.width - inset - labelWidth - 5
        const startY = part.labelY * size.height + 18
        const elbow = startX + (part.side === 'left' ? 26 : -26)
        labelElements.current.lines[index]?.setAttribute('points', `${startX},${startY} ${elbow},${startY} ${x},${y}`)
        labelElements.current.dots[index]?.setAttribute('cx', String(x))
        labelElements.current.dots[index]?.setAttribute('cy', String(y))
      })
    }
  }, -1)

  return <>
    <ambientLight intensity={mode === 'hero' ? 1.2 : .75} />
    <directionalLight position={[3, 6, 8]} intensity={3.1} color="#f4f8ff" />
    <directionalLight position={[-6, 1, 3]} intensity={1.8} color="#bcd9ed" />
    <directionalLight position={[2, 4, -5]} intensity={2.4} color="#e3d8c7" />
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 6, 3]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 8, 1]} />
      <Lightformer form="rect" intensity={2} color="#a5c4da" position={[-7, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[6, 8, 1]} />
      <Lightformer form="rect" intensity={2} color="#ffffff" position={[2, 0, 8]} scale={[10, 4, 1]} />
    </Environment>
    <ACModel progress={progress} parts={parts} />
    {mode === 'hero' && <ContactShadows position={[0, -1.3, 0]} opacity={.28} scale={15} blur={2.8} far={4} resolution={256} frames={1} color="#34536a" />}
  </>
}

export default function ACScene(props: SceneProps) {
  const compact = useMediaQuery('(max-width: 767px)')
  return <Canvas orthographic camera={{ position: [5, 2.6, 14], near: .1, far: 80, zoom: 60 }} dpr={compact ? [1, 1.5] : [1, 1.75]} frameloop="demand" gl={{ alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: false }} fallback={null} style={{ pointerEvents: 'none' }}><SceneContents {...props} /></Canvas>
}
