/** Stable part IDs form the contract for a future GLTF model replacement. */
export const acParts = [
  { id: 'cover', name: 'Front Cover', description: 'Protects the internal assembly.', side: 'left', labelY: .06, base: [0, .22, .62], exploded: [0, 2.5, 2.1] },
  { id: 'filters', name: 'Air Filters', description: 'Capture dust and airborne particles.', side: 'left', labelY: .25, base: [-.14, .35, .29], exploded: [-.45, 1.28, 1.25] },
  { id: 'coil', name: 'Evaporator Coil', description: 'Transfers heat during cooling.', side: 'left', labelY: .44, base: [-.2, .14, -.06], exploded: [-.25, .15, .35] },
  { id: 'blower', name: 'Blower Wheel', description: 'Circulates conditioned air.', side: 'left', labelY: .63, base: [-.25, -.54, .05], exploded: [-.4, -1.05, 1.05] },
  { id: 'tray', name: 'Drain Tray', description: 'Collects condensation.', side: 'left', labelY: .82, base: [0, -.86, .04], exploded: [-.1, -1.95, .9] },
  { id: 'frame', name: 'Structural Frame', description: 'Supports the internal components.', side: 'right', labelY: .1, base: [0, 0, -.55], exploded: [0, .4, -1.55] },
  { id: 'board', name: 'Control Board', description: 'Manages electronic operation.', side: 'right', labelY: .34, base: [2.75, .3, .08], exploded: [3.85, .65, .5] },
  { id: 'motor', name: 'Fan Motor', description: 'Drives the blower assembly.', side: 'right', labelY: .58, base: [2.61, -.52, .05], exploded: [3.65, -.85, 1.3] },
  { id: 'louvers', name: 'Airflow Louvers', description: 'Direct airflow into the room.', side: 'right', labelY: .82, base: [0, -.87, .67], exploded: [0, -2.6, 2.05] },
] as const

export type PartId = (typeof acParts)[number]['id']
export type ProgressRef = { current: number }
export type LabelElements = { lines: (SVGPolylineElement | null)[]; dots: (SVGCircleElement | null)[] }

export const stages = [
  { short: 'Assembled', title: 'A complete system.', description: 'Designed to work together.', progress: .035 },
  { short: 'Open', title: 'Look inside.', description: 'The cover and filters move aside.', progress: .25 },
  { short: 'Inside', title: 'Every part has a purpose.', description: 'Coil, blower, motor and controls.', progress: .44 },
  { short: 'Every component', title: 'The engineering behind your comfort.', description: 'Nine components. One system.', progress: .65 },
  { short: 'Back together', title: 'Every part matters.', description: 'Professional care keeps it running.', progress: .995 },
] as const

export function getStage(progress: number) {
  return progress < .12 ? 0 : progress < .32 ? 1 : progress < .55 ? 2 : progress < .77 ? 3 : 4
}

export function smoothStep(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

export function getPartSeparation(id: PartId, progress: number) {
  const isOuter = id === 'cover' || id === 'filters' || id === 'louvers'
  const opening = isOuter ? smoothStep(.09, .32, progress) : smoothStep(.29, .55, progress)
  const closing = isOuter ? smoothStep(.83, .98, progress) : smoothStep(.76, .93, progress)
  return opening * (1 - closing)
}
