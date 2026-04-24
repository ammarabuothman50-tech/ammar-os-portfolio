import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LINES = [
  { text: 'AMMAR-OS v1.0.0 — UEFI Secure Boot', type: 'title' },
  { text: 'Copyright (c) 2025 Ammar AbuOthman. All rights reserved.', type: 'muted' },
  { text: '', type: 'blank' },
  { text: 'CPU     Human Brain @ Analytical Mode', type: 'default' },
  { text: 'MEMORY  8+ Years Engineering Foundation', type: 'default' },
  { text: 'STORAGE Angular · React · Node.js · FastAPI · TypeScript', type: 'default' },
  { text: 'GPU     UI/UX Rendering Engine v17', type: 'default' },
  { text: '', type: 'blank' },
  { text: 'Angular 17 services', type: 'ok', badge: 'OK' },
  { text: 'TypeScript compiler', type: 'ok', badge: 'OK' },
  { text: 'REST API connections', type: 'ok', badge: 'OK' },
  { text: 'RxJS reactive streams', type: 'ok', badge: 'OK' },
  { text: 'SOLID principles module', type: 'ok', badge: 'OK' },
  { text: 'FastAPI backend service', type: 'ok', badge: 'OK' },
  { text: 'Problem-solving engine', type: 'ok', badge: 'OK' },
  { text: '', type: 'blank' },
  { text: 'System ready. Welcome to AMMAR OS.', type: 'info' },
]

const DELAY_PER_LINE = 120

export default function BootSequence({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [barWidth, setBarWidth]         = useState(0)
  const [showPrompt, setShowPrompt]     = useState(false)

  useEffect(() => {
    if (visibleCount < LINES.length) {
      const t = setTimeout(() => setVisibleCount(v => v + 1), DELAY_PER_LINE)
      return () => clearTimeout(t)
    } else {
      const t1 = setTimeout(() => setBarWidth(100), 50)
      const t2 = setTimeout(() => setShowPrompt(true), 900)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    }
  }, [visibleCount])

  useEffect(() => {
    if (!showPrompt) return
    const handle = () => onComplete()
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [showPrompt, onComplete])

  return (
    <motion.div
      className="boot"
      onClick={() => { if (showPrompt) onComplete() }}
    >
      <div className="boot__inner">
        <div className="boot__logo-row">
          <span className="boot__logo">AMMAR OS</span>
          <span className="boot__version">v1.0.0</span>
        </div>

        {LINES.slice(0, visibleCount).map((line, i) => {
          if (line.type === 'blank') return <div key={i} style={{ height: 6 }} />
          return (
            <motion.div
              key={i}
              className={`boot__line boot__line--${line.type}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.12 }}
            >
              {line.badge && (
                <span className={`boot__badge boot__badge--${line.type}`}>{line.badge}</span>
              )}
              {line.text}
            </motion.div>
          )
        })}

        {visibleCount >= LINES.length && (
          <>
            <div className="boot__bar-wrap">
              <motion.div
                className="boot__bar"
                initial={{ width: '0%' }}
                animate={{ width: `${barWidth}%` }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              />
            </div>
            {showPrompt && (
              <div className="boot__ready">▶ Press any key or click to continue...</div>
            )}
          </>
        )}
      </div>
    </motion.div>
  )
}
