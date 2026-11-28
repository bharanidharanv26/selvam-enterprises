import { ArrowUp } from 'lucide-react'
import { company, navigation } from '../config/company'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>AC installation, service, maintenance and repair in Chennai.</p>
            <div className="footer-contact-links">
              <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}>{company.phone}</a>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </div>
          </div>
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
