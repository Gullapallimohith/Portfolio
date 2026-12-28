import { SITE_META, WHO_I_AM } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ExternalArrowIcon, GitHubIcon, LinkedInIcon, PortraitPlaceholderIcon } from './Icons'

export function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="section about-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <p className="section-eyebrow-pill">{WHO_I_AM.eyebrow}</p>
          <h2 className="section-title">
            Who <span className="section-title-silver">I Am</span>
          </h2>
          <p className="section-lead">
            Computer Science and Engineering student building full-stack software across modern
            web frameworks and databases.
          </p>
        </div>

        <div className="who-grid">
          {/* Left profile & photo card */}
          <article className="who-card who-profile-card">
            <div className="who-photo-box">
              {WHO_I_AM.photoSrc ? (
                <img src={WHO_I_AM.photoSrc} alt={SITE_META.name} className="who-photo-img" />
              ) : (
                <div className="who-photo-placeholder" role="img" aria-label="Portrait photo placeholder">
                  <PortraitPlaceholderIcon size={46} />
                  <span>Photo Placeholder</span>
                </div>
              )}
            </div>

            <div className="who-profile-body">
              <h3 className="who-profile-name">Hi, I&apos;m {SITE_META.name}</h3>
              <p className="who-profile-bio">{WHO_I_AM.shortBio}</p>

              <div className="who-social-row">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-circle-link"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon size={17} />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-circle-link"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon size={17} />
                </a>
              </div>

              <a href="#contact" className="btn-pill btn-pill-white who-cta-btn">
                <span>Contact Me</span>
                <ExternalArrowIcon size={14} />
              </a>
            </div>
          </article>

          {/* Right bio, tags & education table card */}
          <article className="who-card who-details-card">
            <p className="who-extended-bio">{WHO_I_AM.extendedBio}</p>

            <ul className="who-tags-list" aria-label="Core focus areas">
              {WHO_I_AM.tags.map((tag) => (
                <li key={tag} className="who-tag-pill">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="education-table-wrap">
              <table className="education-table">
                <caption className="sr-only">Education and technical focus</caption>
                <thead>
                  <tr>
                    <th scope="col">Institution / Area</th>
                    <th scope="col">Program / Scope</th>
                    <th scope="col">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {WHO_I_AM.educationTable.map((row) => (
                    <tr key={row.institution}>
                      <td className="edu-cell-primary">{row.institution}</td>
                      <td>{row.program}</td>
                      <td className="edu-cell-muted">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
