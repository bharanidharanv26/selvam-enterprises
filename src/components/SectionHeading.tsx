import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

export function SectionHeading({ eyebrow, children, description, className }: { eyebrow: string; children: ReactNode; description?: string; className?: string }) {
  return (
    <div className={cn('section-heading', className)} data-reveal>
      <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
