import { useState } from 'react'
import { FAQS, SITE_META } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ExternalArrowIcon, GitHubIcon, LinkedInIcon, PlusMinusIcon } from './Icons'

export function Faq() {
  const { ref, isVisible } = useScrollReveal()
  const [openId, setOpenId] = useState(FAQS[0].id)

  const handleToggle = (id) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section id="faq" className="section faq-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="faq-grid">
          <div className="faq-left">
            <p className="section-eyebrow-pill">FAQ</p>
            <h2 className="section-title">
              Questions &amp; <span className="section-title-silver">Answers</span>
            </h2>
            <p className="section-lead">
              Quick details about my tech stack, projects, and academic background.
            </p>

            <div className="faq-cta-card">
              <h3 className="faq-cta-title">Explore Repositories &amp; Profiles</h3>
              <p className="faq-cta-text">
                Review source code on GitHub or connect directly via LinkedIn.
              </p>
              <div className="faq-cta-actions">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-pill-dark btn-pill-sm"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-pill-white btn-pill-sm"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                  <ExternalArrowIcon size={13} />
                </a>
              </div>
            </div>
          </div>

          <div className="faq-accordion" role="region" aria-label="Frequently asked questions">
            {FAQS.map((item, idx) => {
              const isOpen = openId === item.id
              const buttonId = `faq-btn-${item.id}`
              const panelId = `faq-panel-${item.id}`

              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <h3 className="faq-heading">
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                    >
                      <span className="faq-question-text">
                        <span className="faq-number">{idx + 1}.</span> {item.question}
                      </span>
                      <span className="faq-icon" aria-hidden="true">
                        <PlusMinusIcon isOpen={isOpen} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-panel"
                    hidden={!isOpen}
                  >
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
