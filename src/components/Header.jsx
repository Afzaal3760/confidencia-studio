import { useEffect, useState } from 'react'
import './Header.css'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#programs', label: 'Programs' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  /* Header shadow on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Scrollspy — highlights the nav link of the section in view */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = NAV_LINKS.map((l) => ({ link: l.href, el: document.querySelector(l.href) })).filter(
      (s) => s.el,
    )
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const match = sections.find((s) => s.el === en.target)
            if (match) setActive(match.link)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => spy.observe(s.el))
    return () => spy.disconnect()
  }, [])

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label="The Confidencia Studio — home">
          <span className="brand-name">
            <strong>THE CONFIDENCIA</strong>
            <span>Studio</span>
          </span>
        </a>
        <nav className={`main${menuOpen ? ' open' : ''}`} id="mainNav" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.href ? 'is-active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn small grad" href="#book">
          Book a Consultation
        </a>
        <button
          className="menu-btn"
          id="menuBtn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mainNav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
