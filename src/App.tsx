import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import TechnicalAdvantages from './components/TechnicalAdvantages'
import UseCases from './components/UseCases'
import ValueProposition from './components/ValueProposition'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar 
        mobileMenuOpen={mobileMenuOpen} 
        toggleMobileMenu={toggleMobileMenu} 
      />
      <main>
        <Hero />
        <Features />
        <TechnicalAdvantages />
        <UseCases />
        <ValueProposition />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}

export default App