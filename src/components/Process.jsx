import { PROCESS_STEPS } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ProcessIcon } from './Icons'

export function Process() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="process" className="section process-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header section-header--center">
          <p className="section-eyebrow-pill">Workflow</p>
          <h2 className="section-title">
            My <span className="section-title-silver">Process</span>
          </h2>
          <p className="section-lead">
            A clear four-step approach from initial requirements to tested implementation.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((item) => (
            <article key={item.id} className="process-card">
              <div className="process-card-top">
                <span className="process-icon-box">
                  <ProcessIcon type={item.icon} />
                </span>
                <span className="process-step-num">{item.step}</span>
              </div>
              <h3 className="process-card-title">{item.title}</h3>
              <p className="process-card-desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="process-banner">
          <div className="process-banner-copy">
            <strong>From Idea to Working Software</strong>
            <span>See how this process comes together across my full-stack builds.</span>
          </div>
          <a href="#projects" className="btn-pill btn-pill-dark btn-pill-sm">
            See Projects
          </a>
        </div>
      </div>
    </section>
  )
}
