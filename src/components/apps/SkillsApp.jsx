import { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../../data/portfolio.js'

const CATEGORIES = Object.keys(skills)

/* Color per category accent */
const CAT_COLOR = {
  Frontend: 'var(--accent)',
  Backend:  'var(--green)',
  Tools:    'var(--purple)',
  Concepts: 'var(--orange)',
}

export default function SkillsApp() {
  const [active, setActive] = useState('Frontend')

  return (
    <div className="skills">
      {/* Category tabs */}
      <div className="skills__tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`skills__tab${active === cat ? ' is-active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill bars */}
      <div className="skills__list">
        {skills[active].map((skill, i) => (
          <div className="sbar" key={skill.name}>
            <div className="sbar__head">
              <span className="sbar__name">{skill.name}</span>
              <span className="sbar__pct">{skill.level}%</span>
            </div>
            <div className="sbar__track">
              <motion.div
                className="sbar__fill"
                style={{ background: `linear-gradient(90deg, ${CAT_COLOR[active]}, ${CAT_COLOR[active]}99)` }}
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
