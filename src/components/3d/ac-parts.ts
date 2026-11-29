/** Stable part IDs form the contract for a future GLTF model replacement. */
export const acParts = [
  { id: 'cover', base: [0, .22, .62], exploded: [0, 2.45, 1.6], opens: [.06, .34], closes: [.76, .94] },
  { id: 'filters', base: [-.14, .35, .29], exploded: [-.3, 1.23, 1.05], opens: [.13, .4], closes: [.7, .88] },
  { id: 'coil', base: [-.2, .14, -.06], exploded: [-.3, .02, .4], opens: [.21, .46], closes: [.63, .82] },
  { id: 'blower', base: [-.25, -.54, .05], exploded: [-.35, -1.04, 1.1], opens: [.25, .48], closes: [.6, .8] },
  { id: 'tray', base: [0, -.86, .04], exploded: [-.1, -1.85, .65], opens: [.28, .51], closes: [.61, .8] },
  { id: 'frame', base: [0, 0, -.55], exploded: [0, .35, -1.65], opens: [.19, .44], closes: [.62, .8] },
  { id: 'board', base: [2.75, .3, .08], exploded: [3.65, .65, .65], opens: [.2, .46], closes: [.62, .82] },
  { id: 'motor', base: [2.61, -.52, .05], exploded: [3.55, -.95, 1.05], opens: [.24, .48], closes: [.6, .8] },
  { id: 'louvers', base: [0, -.87, .67], exploded: [0, -2.55, 1.5], opens: [.1, .36], closes: [.72, .92] },
] as const

export type PartId = (typeof acParts)[number]['id']

export function smoothStep(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

/** Open the shell first; seat the internal parts before closing the shell. */
export function getPartSeparation(id: PartId, progress: number) {
  const part = acParts.find((item) => item.id === id)!
  const opening = smoothStep(part.opens[0], part.opens[1], progress)
  const closing = smoothStep(part.closes[0], part.closes[1], progress)
  return opening * (1 - closing)
}
