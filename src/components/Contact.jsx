import { useEffect, useState } from 'react'
import { NAV_LINKS, SITE_META } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  BrandLogo,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExternalArrowIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons'

export function Contact() {
  const { ref, isVisible } = useScrollReveal()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timeoutId = window.setTimeout(() => {
      setCopied(false)
    }, 2500)
    return () => window.clearTimeout(timeoutId)
  }, [copied])

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_META.email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = SITE_META.email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'absolute'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contact" className="section contact-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="contact-panel">
          <div className="contact-header-row">
            <div className="contact-copy">
              <p className="section-eyebrow-pill">Contact</p>
              <h2 className="section-title">
                Let&apos;s <span className="section-title-silver">Connect</span>
              </h2>
              <p className="contact-lead">
                Explore my repositories on GitHub, connect on LinkedIn, or reach out directly via
                email.
              </p>
            </div>

            <div className="contact-header-actions">
              <a
                href={SITE_META.resumeUrl}
                download={SITE_META.resumeFileName}
                className="btn-pill btn-pill-white btn-pill-sm"
              >
                <DownloadIcon size={15} />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`btn-pill btn-pill-sm contact-copy-btn ${
                  copied ? 'btn-pill-white' : 'btn-pill-dark'
                }`}
                aria-live="polite"
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Copied!' : 'Copy email'}</span>
              </button>
            </div>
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

            <a href={`mailto:${SITE_META.email}`} className="contact-link-card">
              <span className="contact-link-icon">
                <MailIcon size={22} />
              </span>
              <span className="contact-link-details">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-url">{SITE_META.email}</span>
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
              <span>{SITE_META.brandName}</span>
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
              <a
                href={`mailto:${SITE_META.email}`}
                className="icon-circle-link"
                aria-label={`Email ${SITE_META.email}`}
              >
                <MailIcon size={16} />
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
            <p className="footer-meta">
              {SITE_META.name} •{' '}
              <a href={`mailto:${SITE_META.email}`} className="footer-email-link">
                {SITE_META.email}
              </a>
            </p>
            <p className="footer-meta">
              {SITE_META.degree} • {SITE_META.university}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
