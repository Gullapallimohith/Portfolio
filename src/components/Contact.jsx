import { NAV_LINKS, SITE_META } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { BrandLogo, ExternalArrowIcon, GitHubIcon, LinkedInIcon } from './Icons'

export function Contact() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <footer id="contact" className="section contact-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="section-eyebrow-pill">Contact</p>
            <h2 className="section-title">
              Let&apos;s <span className="section-title-silver">Connect</span>
            </h2>
            <p className="contact-lead">
              Explore my repositories on GitHub or connect with me on LinkedIn.
            </p>
          </div>

          <div className="contact-links">
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-icon">
                <GitHubIcon size={22} />
              </span>
              <span className="contact-link-details">
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-url">github.com/{SITE_META.githubHandle}</span>
              </span>
              <span className="contact-link-arrow">
                <ExternalArrowIcon size={17} />
              </span>
            </a>

            <a
              href={SITE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-icon">
                <LinkedInIcon size={22} />
              </span>
              <span className="contact-link-details">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-url">linkedin.com/in/{SITE_META.linkedinHandle}</span>
              </span>
              <span className="contact-link-arrow">
                <ExternalArrowIcon size={17} />
              </span>
            </a>
          </div>
        </div>

        <div className="footer-shell">
          <div className="footer-top">
            <a href="#hero" className="footer-brand" aria-label={`${SITE_META.name} — Back to top`}>
              <BrandLogo size={28} />
              <span>{SITE_META.initials}</span>
            </a>

            <div className="footer-social-icons">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-circle-link"
                aria-label="GitHub"
              >
                <GitHubIcon size={16} />
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-circle-link"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={16} />
              </a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer-nav-link">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="footer-nav-link">
              Contact
            </a>
          </nav>

          <div className="footer-bottom">
            <p className="footer-meta">{SITE_META.name}</p>
            <p className="footer-meta">
              {SITE_META.degree} • {SITE_META.university}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
