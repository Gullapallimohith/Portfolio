import { PROJECTS, SITE_META } from '../data/portfolioData'
import { DownloadIcon, ExternalArrowIcon, GitHubIcon } from './Icons'

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Subtle monochrome silver architectural arc backdrop */}
      <svg
        className="hero-backdrop-arcs"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-80 480C260 120 740 40 1520 260"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="44"
        />
        <path
          d="M120 580C490 210 920 120 1540 380"
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth="1.5"
        />
        <path
          d="M-60 320C340 40 840 -10 1480 180"
          stroke="rgba(255, 255, 255, 0.035)"
          strokeWidth="1"
        />
      </svg>

      <div className="container hero-container">
        <div className="hero-header-block">
          <p className="section-eyebrow-pill">
            {SITE_META.degree} • {SITE_META.university}
          </p>

          <h1 className="hero-title">
            {SITE_META.name}{' '}
            <span className="section-title-silver hero-title-role">{SITE_META.role}</span>
          </h1>

          <p className="hero-description">
            Building web applications with React, TypeScript, Spring Boot, FastAPI, relational
            databases and Solidity smart contracts.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-pill btn-pill-white">
              View Projects
            </a>
            <a
              href={SITE_META.resumeUrl}
              download={SITE_META.resumeFileName}
              className="btn-pill btn-pill-dark"
            >
              <DownloadIcon size={16} />
              <span>Download Resume</span>
            </a>
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-dark"
            >
              <GitHubIcon size={17} />
              <span>GitHub</span>
              <ExternalArrowIcon size={14} />
            </a>
          </div>
        </div>

        <div className="hero-screenshots-grid" aria-label="Project screenshot previews">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className="hero-screenshot-card"
            >
              <div className="hero-screenshot-frame">
                <img
                  src={project.imageSrc}
                  alt={`${project.title} preview`}
                  className="hero-screenshot-img"
                />
              </div>
              <div className="hero-screenshot-meta">
                <span className="hero-screenshot-title">{project.title}</span>
                <span className="hero-screenshot-badge">{project.status}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
