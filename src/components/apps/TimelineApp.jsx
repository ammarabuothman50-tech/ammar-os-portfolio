import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { experience } from '../../data/portfolio.js'

export default function TimelineApp() {
  const [expanded, setExpanded] = useState('optimum') // first entry open by default

  return (
    <div className="timeline">
      <div className="tl">
        {/* Animated connecting line */}
        <motion.div
          className="tl__line"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.2 }}
        />

        {experience.map((entry, i) => {
          const isExpanded = expanded === entry.id
          return (
            <motion.div
              key={entry.id}
              className={`tentry${entry.current ? ' is-current' : ''}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
            >
              {/* Dot */}
              <div className="tentry__dot-col">
                <div
                  className="tentry__dot"
                  style={{ background: entry.color, color: entry.color }}
                >
                  {i + 1}
                </div>
              </div>

              {/* Card */}
              <div
                className="tentry__card"
                onClick={() => setExpanded(isExpanded ? null : entry.id)}
                style={{ borderColor: isExpanded ? `${entry.color}55` : undefined }}
              >
                <div className="tentry__top">
                  <span className="tentry__role">{entry.role}</span>
                  <span className="tentry__period">{entry.period}</span>
                </div>
                <div className="tentry__company">{entry.company} · {entry.location}</div>

                {entry.current && (
                  <div className="tentry__live">Currently here</div>
                )}

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="tentry__bullets">
                        {entry.highlights.map((h, j) => (
                          <div key={j} className="tentry__bullet">{h}</div>
                        ))}
                      </div>
                      {entry.tech.length > 0 && (
                        <div className="tentry__techs">
                          {entry.tech.map(t => (
                            <span
                              key={t}
                              className="tentry__tech"
                              style={{ borderColor: `${entry.color}33`, color: entry.color }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
