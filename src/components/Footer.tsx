import { ArrowUp } from 'lucide-react'
import { navigation } from '../config/company'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Brand />
          <nav aria-label="Footer navigation">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Selvam Enterprises. All Rights Reserved.</p>
          <a href="#home" aria-label="Back to top">Back to top <ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  )
}
