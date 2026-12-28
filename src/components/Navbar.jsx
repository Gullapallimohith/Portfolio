import { useEffect, useState } from 'react'
import { NAV_LINKS, SITE_META } from '../data/portfolioData'
import { BrandLogo } from './Icons'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    const desktopQuery = window.matchMedia('(min-width: 900px)')
    const onViewportChange = (event) => {
      if (event.matches) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    desktopQuery.addEventListener('change', onViewportChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktopQuery.removeEventListener('change', onViewportChange)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar-wrapper">
      <div className={`navbar-pill ${scrolled ? 'navbar-pill--scrolled' : ''}`}>
        <a
          href="#hero"
          className="navbar-brand"
          aria-label={`${SITE_META.name} — Back to top`}
          onClick={closeMenu}
        >
          <BrandLogo size={30} />
          <span className="navbar-brand-text">{SITE_META.brandName}</span>
        </a>

        <nav className="navbar-nav" aria-label="Primary navigation">
          <ul className="navbar-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a href="#contact" className="btn-pill btn-pill-dark btn-pill-sm navbar-cta">
            Contact Me
          </a>

          <button
            type="button"
            className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggle-bar" />
            <span className="navbar-toggle-bar" />
            <span className="navbar-toggle-bar" />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`navbar-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="navbar-mobile-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar-mobile-link" onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="navbar-mobile-link navbar-mobile-cta" onClick={closeMenu}>
                Contact Me
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
