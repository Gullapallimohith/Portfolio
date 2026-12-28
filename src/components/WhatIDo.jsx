import { CAPABILITIES } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { CapabilityIcon } from './Icons'
import { SkillsOrbit } from './SkillsOrbit'

export function WhatIDo() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="skills" className="section whatido-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="whatido-header">
          <div className="whatido-header-copy">
            <p className="section-eyebrow-pill">Skills</p>
            <h2 className="section-title">
              What <span className="section-title-silver">I Do</span>
            </h2>
            <p className="section-lead">
              Core engineering areas and technologies I use across full-stack web and smart-contract
              applications.
            </p>
          </div>

          <a href="#projects" className="btn-pill btn-pill-white">
            View Projects
          </a>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map((cap) => (
            <article key={cap.id} className="capability-card">
              <div className="capability-head">
                <span className="capability-icon-box">
                  <CapabilityIcon type={cap.icon} />
                </span>
                <h3 className="capability-title">{cap.title}</h3>
              </div>
              <p className="capability-desc">{cap.description}</p>
              <ul className="capability-tags" aria-label={`${cap.title} technologies`}>
                {cap.tags.map((tag) => (
                  <li key={tag} className="capability-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <SkillsOrbit />
      </div>
    </section>
  )
}
