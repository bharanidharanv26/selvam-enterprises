import { Snowflake } from 'lucide-react'
import { cn } from '../lib/utils'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={cn('brand', light && 'brand-light')} aria-label="Selvam Enterprises home">
      <span className="brand-mark" aria-hidden="true"><Snowflake strokeWidth={1.35} /></span>
      <span className="brand-type">SELVAM<span>ENTERPRISES</span></span>
    </a>
  )
}
