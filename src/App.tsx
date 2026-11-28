import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { ACExperience } from './components/3d/ACExperience'
import { WhyChooseUs } from './components/WhyChooseUs'
import { ServiceProcess } from './components/ServiceProcess'
import { Internship } from './components/Internship'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { SEO } from './components/SEO'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  const [service, setService] = useState('')
  useScrollReveal()
  return <><SEO /><a className="skip-link" href="#main-content">Skip to content</a><Navbar /><main id="main-content"><Hero /><About /><Services onSelect={setService} /><ACExperience /><WhyChooseUs /><ServiceProcess /><Internship onSelect={setService} /><Contact selectedService={service} onServiceChange={setService} /></main><Footer /></>
}
