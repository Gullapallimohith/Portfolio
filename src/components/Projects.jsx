import { PROJECTS } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ProjectCard({ project, index }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.12 })
  const isReversed = index % 2 === 1

  return (
    <article
      id={`project-${project.id}`}
      ref={ref}
      className={`project-card reveal ${isVisible ? 'is-visible' : ''} ${
        isReversed ? 'project-card--reversed' : ''
      }`}
    >
      <div className="project-media-wrap">
        <img
          src={project.imageSrc}
          alt={`${project.title} preview`}
          className="project-media-img"
          loading="lazy"
        />
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-eyebrow">{project.eyebrow}</span>
          <span className="project-status-pill">{project.status}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
          {project.tech.map((item) => (
            <li key={item} className="project-tech-tag">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Projects() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div ref={ref} className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="section-eyebrow-pill">Projects</p>
          <h2 className="section-title">
            Selected <span className="section-title-silver">Work</span>
          </h2>
          <p className="section-lead">
            Applications and prototypes built across React, Spring Boot, FastAPI, SQL databases,
            and Solidity.
          </p>
        </div>

        <div className="projects-stack">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
