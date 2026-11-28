import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation, company } from '../config/company'
import { Button } from './ui/button'
import { Brand } from './Brand'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const previousOverflow = useRef<string | null>(null)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id === 'engineering' ? '#services' : `#${entry.target.id}`)
      })
    }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 })
    navigation.forEach(({ href }) => {
      const element = document.querySelector(href)
      if (element) observer.observe(element)
    })
    const engineering = document.getElementById('engineering')
    if (engineering) observer.observe(engineering)
    return () => { window.removeEventListener('scroll', update); observer.disconnect() }
  }, [])

  useEffect(() => {
    if (!open) return
    const media = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => { if (media.matches) dialog.current?.close() }
    media.addEventListener('change', closeOnDesktop)
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [open])

  useEffect(() => () => {
    if (previousOverflow.current !== null) document.body.style.overflow = previousOverflow.current
  }, [])

  function openMenu() {
    dialog.current?.showModal()
    previousOverflow.current = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setOpen(true)
  }

  function restoreAfterClose() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current
      previousOverflow.current = null
    }
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  const closeMenu = () => dialog.current?.close()
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>{label}</a>)}
        </nav>
        <Button asChild size="sm" className="header-cta"><a href="#contact">Contact Us <ArrowUpRight size={15} /></a></Button>
        <button ref={trigger} className="menu-trigger" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-navigation" onClick={openMenu}><Menu size={25} /></button>
      </div>
      <dialog ref={dialog} id="mobile-navigation" className="mobile-menu" aria-labelledby="menu-title" onClick={(event) => { if (event.target === event.currentTarget) closeMenu() }} onClose={restoreAfterClose}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-top"><span id="menu-title" className="eyebrow">SELVAM ENTERPRISES</span><button className="menu-trigger" onClick={closeMenu} aria-label="Close navigation" autoFocus><X /></button></div>
          <nav aria-label="Mobile navigation">{navigation.map(({ href, label }, index) => <a key={href} href={href} onClick={closeMenu}><span>0{index + 1}</span>{label}<ArrowUpRight size={21} /></a>)}</nav>
          <div className="mobile-menu-bottom"><span className="status-dot" />Air conditioning specialists<p>{company.location}</p></div>
        </div>
      </dialog>
    </header>
  )
}
