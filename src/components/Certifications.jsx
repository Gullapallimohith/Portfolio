import { CERTIFICATIONS } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Certifications() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="certifications" className="section certifications-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <p className="section-eyebrow-pill">Certifications</p>
          <h2 className="section-title">
            Cloud &amp; AI <span className="section-title-silver">Certifications</span>
          </h2>
          <p className="section-lead">
            Credentials across Amazon Web Services and Microsoft Azure.
          </p>
        </div>

        <div className="certifications-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="certification-card">
              <div className="certification-card-top">
                <span className="certification-issuer-pill">{cert.code}</span>
              </div>
              <h3 className="certification-title">{cert.title}</h3>
              <p className="certification-issuer">{cert.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
