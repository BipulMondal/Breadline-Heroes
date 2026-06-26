'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Work', href: '#work' },
  { label: 'Join Us', href: '#join' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-royal-100' : 'bg-white border-b border-royal-50'
      }`}
    >
      <div className="section-container flex items-center justify-between h-16 lg:h-[72px]">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="w-[155px] h-[60px] rounded-full flex items-center justify-center">
            <img src="/images/logo.webp" alt="Breadlines Heroes" className="object-contain h-full w-full" />
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-royal-400 hover:text-royal font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#join" className="btn-gold text-sm py-2.5 px-5 hidden sm:inline-flex">
            Join Our Team
          </a>
          <button
            className="md:hidden p-2 text-royal"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-royal-100 shadow-card-lg">
          <div className="section-container py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-royal-400 hover:text-royal font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#join" className="btn-gold w-full mt-3" onClick={() => setIsOpen(false)}>
              Join Our Team
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
