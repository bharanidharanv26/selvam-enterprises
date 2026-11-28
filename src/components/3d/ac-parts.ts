/** Stable part IDs form the contract for a future GLTF model replacement. */
export const acParts = [
  { id: 'cover', base: [0, .22, .62], exploded: [0, 2.5, 2.1] },
  { id: 'filters', base: [-.14, .35, .29], exploded: [-.45, 1.28, 1.25] },
  { id: 'coil', base: [-.2, .14, -.06], exploded: [-.25, .15, .35] },
  { id: 'blower', base: [-.25, -.54, .05], exploded: [-.4, -1.05, 1.05] },
  { id: 'tray', base: [0, -.86, .04], exploded: [-.1, -1.95, .9] },
  { id: 'frame', base: [0, 0, -.55], exploded: [0, .4, -1.55] },
  { id: 'board', base: [2.75, .3, .08], exploded: [3.85, .65, .5] },
  { id: 'motor', base: [2.61, -.52, .05], exploded: [3.65, -.85, 1.3] },
  { id: 'louvers', base: [0, -.87, .67], exploded: [0, -2.6, 2.05] },
] as const

export type PartId = (typeof acParts)[number]['id']

export function smoothStep(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

/** Outer panels open first, then the internal assembly; both close in reverse. */
export function getPartSeparation(id: PartId, progress: number) {
  const isOuter = id === 'cover' || id === 'filters' || id === 'louvers'
  const opening = isOuter ? smoothStep(.08, .34, progress) : smoothStep(.28, .52, progress)
  const closing = isOuter ? smoothStep(.72, .94, progress) : smoothStep(.8, .96, progress)
  return opening * (1 - closing)
}
