import React, { useState, useEffect } from 'react'

interface NavbarProps {
  mobileMenuOpen: boolean
  toggleMobileMenu: () => void
}

const Navbar: React.FC<NavbarProps> = ({ mobileMenuOpen, toggleMobileMenu }) => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      const sections = ['hero', 'features', 'technical', 'usecases', 'value', 'cta', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      if (mobileMenuOpen) {
        toggleMobileMenu()
      }
    }
  }

  const navLinks = [
    { id: 'hero', label: '首页' },
    { id: 'features', label: '功能介绍' },
    { id: 'technical', label: '技术特点' },
    { id: 'usecases', label: '使用场景' },
    { id: 'value', label: '价值主张' },
    { id: 'contact', label: '联系我们' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <span className="text-2xl md:text-3xl">📊</span>
            <span className={`text-lg md:text-xl font-bold ${
              scrolled ? 'text-primary-500' : 'text-white'
            }`}>
              XESV5 学生表现仪表板
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`font-medium transition-colors duration-200 ${
                  activeSection === link.id
                    ? 'text-primary-500'
                    : scrolled
                    ? 'text-neutral-700 hover:text-primary-500'
                    : 'text-white hover:text-primary-200'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('cta')}
              className="btn-primary"
            >
              立即体验
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <svg
              className={`w-6 h-6 ${scrolled ? 'text-neutral-900' : 'text-white'}`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-96 bg-white shadow-lg' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                activeSection === link.id
                  ? 'bg-primary-50 text-primary-500'
                  : 'text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('cta')}
            className="w-full btn-primary mt-4"
          >
            立即体验
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar