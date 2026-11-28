import { memo, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { acParts, getPartSeparation, type PartId } from './ac-parts'

export type PartGroups = Partial<Record<PartId, THREE.Group | null>>
type Vec3 = [number, number, number]
type MaterialProps = { color: string; roughness: number; metalness: number }

const white: MaterialProps = { color: '#f1f4f7', roughness: .28, metalness: .12 }
const shell: MaterialProps = { color: '#dce4e9', roughness: .36, metalness: .18 }
const metal: MaterialProps = { color: '#a9bdca', roughness: .29, metalness: .77 }
const copper: MaterialProps = { color: '#b47c51', roughness: .32, metalness: .75 }
const graphite: MaterialProps = { color: '#354d5e', roughness: .48, metalness: .35 }

function Box({ size, position = [0, 0, 0], material = white, radius = .045, rotation }: { size: Vec3; position?: Vec3; material?: MaterialProps; radius?: number; rotation?: Vec3 }) {
  return <RoundedBox args={size} radius={radius} smoothness={3} position={position} rotation={rotation}><meshStandardMaterial {...material} /></RoundedBox>
}

/** Repeated fins, blades and grid bars share geometry/material and a single draw call. */
const RepeatedBoxes = memo(function RepeatedBoxes({ count, size, origin, step, material }: { count: number; size: Vec3; origin: Vec3; step: Vec3; material: MaterialProps }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const invalidate = useThree((state) => state.invalidate)
  useLayoutEffect(() => {
    if (!mesh.current) return
    const matrix = new THREE.Matrix4()
    for (let i = 0; i < count; i++) {
      matrix.makeTranslation(origin[0] + step[0] * i, origin[1] + step[1] * i, origin[2] + step[2] * i)
      mesh.current.setMatrixAt(i, matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
    invalidate()
  }, [count, origin, step, invalidate])
  return <instancedMesh ref={mesh} args={[undefined, undefined, count]}><boxGeometry args={size} /><meshStandardMaterial {...material} /></instancedMesh>
})

function Cylinder({ position = [0, 0, 0], radius, length, material = metal, radialSegments = 24 }: { position?: Vec3; radius: number; length: number; material?: MaterialProps; radialSegments?: number }) {
  return <mesh position={position} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[radius, radius, length, radialSegments]} /><meshStandardMaterial {...material} /></mesh>
}

function Panel() {
  // Canvas decal is local, so the scene never depends on remote font or texture requests.
  const display = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256; canvas.height = 96
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, 256, 96)
    ctx.fillStyle = '#718999'; ctx.font = '300 58px Arial'; ctx.fillText('24°', 22, 68)
    ctx.fillStyle = '#8cbbc3'; ctx.beginPath(); ctx.arc(194, 51, 5, 0, Math.PI * 2); ctx.fill()
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
  return <><Box size={[6.45, 1.48, .39]} radius={.18} material={white} /><Box size={[6.07, .017, .012]} position={[0, -.55, .2]} radius={.004} material={{ color: '#b1c2ce', roughness: .4, metalness: .35 }} /><mesh position={[2.35, -.27, .203]}><planeGeometry args={[.55, .207]} /><meshBasicMaterial map={display} transparent depthWrite={false} /></mesh><Box size={[.36, .017, .005]} position={[-2.5, .1, .2]} radius={.003} material={{ color: '#9aafbd', roughness: .4, metalness: .5 }} /><Box size={[.22, .01, .005]} position={[-2.57, .055, .2]} radius={.002} material={{ color: '#c0cdd6', roughness: .4, metalness: .5 }} /></>
}

function Filter({ x }: { x: number }) {
  return <group position={[x, 0, 0]}><Box size={[2.42, .87, .045]} radius={.015} material={{ color: '#485f69', roughness: .8, metalness: .15 }} /><RepeatedBoxes count={34} size={[.012, .82, .027]} origin={[-1.16, 0, .04]} step={[.07, 0, 0]} material={{ color: '#95a9ae', roughness: .8, metalness: .2 }} /><RepeatedBoxes count={13} size={[2.38, .012, .025]} origin={[0, -.39, .042]} step={[0, .065, 0]} material={{ color: '#829c9f', roughness: .8, metalness: .2 }} /><Box size={[2.48, .055, .08]} position={[0, .46, 0]} radius={.01} material={graphite} /><Box size={[2.48, .055, .08]} position={[0, -.46, 0]} radius={.01} material={graphite} />{[-1.23, 1.23].map((side) => <Box key={side} size={[.055, .91, .08]} position={[side, 0, 0]} radius={.01} material={graphite} />)}<Box size={[.32, .13, .07]} position={[0, .51, 0]} radius={.02} material={graphite} /></group>
}

function Coil() {
  return <><RepeatedBoxes count={91} size={[.014, .99, .57]} origin={[-2.55, 0, 0]} step={[.057, 0, 0]} material={metal} />{[-.33, -.11, .11, .33].map((y, index) => <group key={y}><Cylinder position={[0, y, .255]} radius={.042} length={5.34} material={copper} />{index % 2 === 0 && <mesh position={[2.67, y + .11, .255]} rotation={[0, 0, -Math.PI / 2]}><torusGeometry args={[.11, .042, 8, 14, Math.PI]} /><meshStandardMaterial {...copper} /></mesh>}</group>)}<Box size={[5.4, .055, .63]} position={[0, -.53, 0]} material={metal} radius={.01} /><Box size={[5.4, .055, .63]} position={[0, .53, 0]} material={metal} radius={.01} />{[-2.7, 2.7].map((x) => <Box key={x} size={[.045, 1.05, .64]} position={[x, 0, 0]} material={metal} radius={.01} />)}</>
}

function Blower() {
  const blades = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const object = new THREE.Object3D()
    for (let i = 0; i < 38; i++) {
      const theta = i / 38 * Math.PI * 2
      object.position.set(0, Math.cos(theta) * .255, Math.sin(theta) * .255)
      object.rotation.set(theta + .34, 0, 0)
      object.updateMatrix()
      blades.current?.setMatrixAt(i, object.matrix)
    }
    if (blades.current) { blades.current.instanceMatrix.needsUpdate = true; blades.current.computeBoundingSphere() }
  }, [])
  return <><instancedMesh ref={blades} args={[undefined, undefined, 38]}><boxGeometry args={[5.05, .025, .13]} /><meshStandardMaterial color="#4c6a7b" roughness={.38} metalness={.46} /></instancedMesh>{[-2.53, -1.26, 0, 1.26, 2.53].map((x) => <Cylinder key={x} position={[x, 0, 0]} radius={.3} length={.045} material={graphite} />)}<Cylinder radius={.045} length={5.65} material={metal} /></>
}

function Motor() {
  return <><Cylinder radius={.28} length={.54} material={metal} /><Cylinder radius={.29} length={.09} position={[-.29, 0, 0]} material={graphite} /><Cylinder radius={.29} length={.09} position={[.29, 0, 0]} material={graphite} /><Cylinder radius={.06} length={.95} material={copper} /><Box size={[.58, .08, .55]} position={[0, -.3, 0]} material={metal} radius={.015} />{[-.13, 0, .13].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.283, .012, 6, 24]} /><meshStandardMaterial {...graphite} /></mesh>)}</>
}

function Tray() {
  return <><Box size={[5.95, .1, .75]} radius={.035} material={shell} /><Box size={[5.95, .2, .055]} position={[0, .1, -.35]} radius={.02} material={shell} /><Box size={[5.95, .12, .055]} position={[0, .055, .35]} radius={.02} material={shell} />{[-2.95, 2.95].map((x) => <Box key={x} size={[.07, .18, .75]} position={[x, .09, 0]} radius={.02} material={shell} />)}<Cylinder position={[3.1, -.015, 0]} radius={.08} length={.3} material={shell} /></>
}

function ControlBoard() {
  return <><Box size={[.65, 1.05, .055]} material={{ color: '#35695d', roughness: .7, metalness: .2 }} radius={.015} /><Box size={[.27, .32, .1]} position={[0, .08, .08]} material={{ color: '#1c2a32', roughness: .5, metalness: .3 }} radius={.012} /><RepeatedBoxes count={7} size={[.032, .05, .07]} origin={[-.13, -.11, .07]} step={[.044, 0, 0]} material={metal} />{[-.2, .17].map((x) => <group key={x}><mesh position={[x, -.31, .1]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.065, .065, .13, 12]} /><meshStandardMaterial color="#41566a" metalness={.4} roughness={.4} /></mesh><Box size={[.16, .13, .14]} position={[x, .38, .09]} material={white} radius={.01} /></group>)}<RepeatedBoxes count={4} size={[.42, .012, .008]} origin={[0, -.18, .034]} step={[0, -.04, 0]} material={{ color: '#bdad6d', roughness: .5, metalness: .6 }} /></>
}

function Louvers() {
  return <>
    <Box size={[6.05, .23, .31]} position={[0, .04, .06]} radius={.06} material={white} rotation={[-.12, 0, 0]} />
    <RepeatedBoxes count={13} size={[.035, .24, .29]} origin={[-2.7, .1, -.1]} step={[.45, 0, 0]} material={shell} />
  </>
}

function Frame() {
  return <><Box size={[6.22, 1.87, .12]} radius={.12} material={shell} /><Box size={[5.7, 1.45, .1]} position={[0, 0, .1]} radius={.08} material={{ color: '#687f8f', roughness: .58, metalness: .3 }} />{[-3.19, 3.19].map((x) => <Box key={x} size={[.26, 1.97, 1.12]} position={[x, -.02, .43]} radius={.12} material={white} />)}<Box size={[6.35, .13, 1.1]} position={[0, .94, .4]} radius={.05} material={shell} /><RepeatedBoxes count={61} size={[.038, .025, .7]} origin={[-2.85, 1.015, .32]} step={[.095, 0, 0]} material={graphite} /><Box size={[6.05, .32, .07]} position={[0, -.72, 1.04]} radius={.025} material={{ color: '#142c3b', roughness: .85, metalness: .05 }} /><Box size={[6.36, .1, .35]} position={[0, -.95, .23]} radius={.035} material={shell} /><RepeatedBoxes count={9} size={[.05, 1.5, .15]} origin={[-2.6, 0, .14]} step={[.65, 0, 0]} material={shell} /></>
}

const contents: Record<PartId, React.ReactNode> = { cover: <Panel />, filters: <><Filter x={-1.28} /><Filter x={1.28} /></>, coil: <Coil />, blower: <Blower />, motor: <Motor />, tray: <Tray />, board: <ControlBoard />, louvers: <Louvers />, frame: <Frame /> }

function applyTransform(group: THREE.Group, part: (typeof acParts)[number], amount: number) {
  group.position.set(THREE.MathUtils.lerp(part.base[0], part.exploded[0], amount), THREE.MathUtils.lerp(part.base[1], part.exploded[1], amount), THREE.MathUtils.lerp(part.base[2], part.exploded[2], amount))
  group.rotation.x = part.id === 'cover' ? -.13 * amount : part.id === 'filters' ? -.12 * amount : 0
  group.rotation.y = part.id === 'board' ? -.25 * amount : 0
}

export function ACModel({ parts, mode = 'hero', progressRef, onIntroEnd }: { parts: RefObject<PartGroups>; mode?: 'hero' | 'scroll'; progressRef?: RefObject<number>; onIntroEnd?: () => void }) {
  const invalidate = useThree((state) => state.invalidate)
  const started = useRef<number | null>(null)
  const ended = useRef(false)

  useFrame((state) => {
    if (mode === 'scroll') {
      const progress = progressRef?.current ?? 0
      for (const part of acParts) {
        const group = parts.current[part.id]
        if (group) applyTransform(group, part, getPartSeparation(part.id, progress))
      }
      return
    }
    if (started.current === null) started.current = state.clock.elapsedTime
    const elapsed = state.clock.elapsedTime - started.current
    let animating = false
    for (const [index, part] of acParts.entries()) {
      const group = parts.current[part.id]
      if (!group) continue
      // Each assembly settles into place in sequence, so the hero opens on motion.
      const t = Math.min(1, Math.max(0, (elapsed - index * .055) / 1.35))
      const eased = 1 - Math.pow(1 - t, 3)
      if (t < 1) animating = true
      applyTransform(group, part, (1 - eased) * .85)
    }
    if (animating) invalidate()
    else if (!ended.current) { ended.current = true; onIntroEnd?.() }
  }, -2)
  return <group name="split-ac-modular-assembly">{acParts.map((part) => <group key={part.id} name={part.id} ref={(node) => { parts.current[part.id] = node }} position={[...part.base]}>{contents[part.id]}</group>)}</group>
}
