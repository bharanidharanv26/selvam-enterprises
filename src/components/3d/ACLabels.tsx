import type { RefObject } from 'react'
import { acParts, type LabelElements } from './ac-parts'

export function ACLabels({ visible, elements }: { visible: boolean; elements: RefObject<LabelElements> }) {
  return <div className={`ac-labels ${visible ? 'is-visible' : ''}`} aria-hidden="true"><svg className="ac-label-lines">{acParts.map((part, index) => <g key={part.id}><polyline ref={(node) => { elements.current.lines[index] = node }} /><circle r="2" ref={(node) => { elements.current.dots[index] = node }} /></g>)}</svg>{acParts.map((part, index) => <div key={part.id} className={`ac-label is-${part.side}`} style={{ top: `${part.labelY * 100}%` }}><div className="ac-label-index">0{index + 1}</div><strong>{part.name}</strong><p>{part.description}</p></div>)}</div>
}
