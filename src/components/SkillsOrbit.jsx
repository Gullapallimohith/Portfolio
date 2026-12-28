import { useMemo, useState } from 'react'
import { ORBIT_SKILLS } from '../data/portfolioData'
import { SkillIcon } from './Icons'

function computeOrbitSlots(items, startAngleOffset = -Math.PI / 2) {
  return items.map((skill, index) => {
    const angle = startAngleOffset + (index / items.length) * Math.PI * 2
    return {
      ...skill,
      xNorm: Number(Math.cos(angle).toFixed(5)),
      yNorm: Number(Math.sin(angle).toFixed(5)),
    }
  })
}

export function SkillsOrbit() {
  const [activeSkill, setActiveSkill] = useState(null)

  const innerSkills = useMemo(
    () => computeOrbitSlots(ORBIT_SKILLS.filter((skill) => skill.orbit === 'inner'), -Math.PI / 2),
    []
  )
  const outerSkills = useMemo(
    () =>
      computeOrbitSlots(
        ORBIT_SKILLS.filter((skill) => skill.orbit === 'outer'),
        -Math.PI / 2 + 0.25
      ),
    []
  )

  return (
    <div className="skills-orbit-block">
      {/* Desktop & Tablet Moving Orbital View */}
      <div className="skills-orbit-wrapper">
        <div
          className="skills-orbit-stage"
          role="region"
          aria-label="Technologies orbiting center emblem"
        >
          <svg
            className="skills-cosmic-rings"
            viewBox="0 0 680 640"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="340"
              cy="320"
              r="142"
              stroke="var(--ring-track-strong)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <circle cx="340" cy="320" r="248" stroke="var(--ring-track-strong)" strokeWidth="1.2" />
            <ellipse
              cx="340"
              cy="320"
              rx="296"
              ry="122"
              stroke="var(--ring-track-faint)"
              strokeWidth="1"
            />
            <ellipse
              cx="340"
              cy="320"
              rx="224"
              ry="90"
              stroke="var(--ring-track-subtle)"
              strokeWidth="1"
            />
          </svg>

          <div className="skills-core" aria-hidden="true">
            <div className="skills-core-orb">
              <img src="/orb-emblem.png" alt="" className="skills-core-emblem" />
            </div>
          </div>

          <div className="orbit-ring orbit-ring--inner">
            {innerSkills.map((skill) => (
              <div
                key={skill.id}
                className="orbit-slot"
                style={{ '--x-norm': skill.xNorm, '--y-norm': skill.yNorm }}
              >
                <button
                  type="button"
                  className={`skill-orbit-node ${activeSkill?.id === skill.id ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onMouseLeave={() => setActiveSkill(null)}
                  onFocus={() => setActiveSkill(skill)}
                  onBlur={() => setActiveSkill(null)}
                  aria-label={`${skill.name} (${skill.category})`}
                >
                  <span className="skill-orbit-icon">
                    <SkillIcon id={skill.id} />
                  </span>
                  <span className="skill-orbit-label">{skill.name}</span>
                </button>
              </div>
            ))}
          </div>

          <div className="orbit-ring orbit-ring--outer">
            {outerSkills.map((skill) => (
              <div
                key={skill.id}
                className="orbit-slot"
                style={{ '--x-norm': skill.xNorm, '--y-norm': skill.yNorm }}
              >
                <button
                  type="button"
                  className={`skill-orbit-node ${activeSkill?.id === skill.id ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onMouseLeave={() => setActiveSkill(null)}
                  onFocus={() => setActiveSkill(skill)}
                  onBlur={() => setActiveSkill(null)}
                  aria-label={`${skill.name} (${skill.category})`}
                >
                  <span className="skill-orbit-icon">
                    <SkillIcon id={skill.id} />
                  </span>
                  <span className="skill-orbit-label">{skill.name}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <p className="skills-orbit-caption" aria-live="polite">
          {activeSkill ? (
            <>
              <strong>{activeSkill.name}</strong>
              <span className="caption-dot" aria-hidden="true">•</span>
              <span>{activeSkill.category}</span>
            </>
          ) : (
            <span>Hover or focus any technology to pause and inspect</span>
          )}
        </p>
      </div>

      {/* Mobile Clean Grid View */}
      <div className="skills-mobile-view">
        <div className="skills-mobile-core" aria-hidden="true">
          <div className="skills-core-orb skills-core-orb--sm">
            <img src="/orb-emblem.png" alt="" className="skills-core-emblem" />
          </div>
        </div>

        <ul className="skills-mobile-grid" aria-label="Technical skills">
          {ORBIT_SKILLS.map((skill) => (
            <li key={skill.id} className="skills-mobile-card">
              <span className="skills-mobile-icon">
                <SkillIcon id={skill.id} />
              </span>
              <span className="skills-mobile-name">{skill.name}</span>
              <span className="skills-mobile-category">{skill.category}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
