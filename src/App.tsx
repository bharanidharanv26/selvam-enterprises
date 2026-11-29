import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { SEO } from './components/SEO'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useHashNavigation } from './hooks/useHashNavigation'

export default function App() {
  const [service, setService] = useState('')
  useScrollReveal()
  useHashNavigation()
  return (
    <>
      <SEO />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services onSelect={setService} />
        <Contact selectedService={service} onServiceChange={setService} />
      </main>
      <Footer />
    </>
  )
}
