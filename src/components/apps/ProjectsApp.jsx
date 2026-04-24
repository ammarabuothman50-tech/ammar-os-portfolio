import { motion } from 'framer-motion'
import { projects } from '../../data/portfolio.js'

export default function ProjectsApp() {
  return (
    <div className="projects">
      <div className="projects__grid">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            className="pcard"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            style={{ borderColor: `${p.color}33` }}
            whileHover={{ borderColor: `${p.color}88` }}
          >
            {/* Colored top stripe */}
            <div className="pcard__stripe" style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}55)` }} />

            <div className="pcard__body">
              <div className="pcard__header">
                <span className="pcard__icon">{p.icon}</span>
                <div className="pcard__meta">
                  <div className="pcard__name">{p.name}</div>
                  <div className="pcard__cat" style={{ color: p.color }}>{p.category}</div>
                </div>
              </div>

              <div className="pcard__desc">{p.description}</div>

              <div className="pcard__highlights">
                {p.highlights.map((h, j) => (
                  <div key={j} className="pcard__hl" style={{ '--hl-color': p.color }}>
                    <span style={{ color: p.color }}>✓</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pcard__tags">
                {p.tech.map(t => (
                  <span key={t} className="tag" style={{ borderColor: `${p.color}33`, color: p.color }}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
