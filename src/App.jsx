import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BootSequence from './components/Boot/BootSequence.jsx'
import Desktop from './components/Desktop/Desktop.jsx'
import MobileShell from './components/Mobile/MobileShell.jsx'

/* Konami code sequence */
const KONAMI = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'b','a',
]

export default function App() {
  const [phase, setPhase] = useState('boot')       // 'boot' | 'desktop'
  const [theme, setTheme] = useState('dark')
  const [eggVisible, setEggVisible] = useState(false)
  const [konamiIdx, setKonamiIdx] = useState(0)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  /* Konami code listener */
  const handleKey = useCallback((e) => {
    const key = e.key
    if (key === KONAMI[konamiIdx]) {
      const next = konamiIdx + 1
      if (next === KONAMI.length) {
        setEggVisible(true)
        setKonamiIdx(0)
      } else {
        setKonamiIdx(next)
      }
    } else {
      setKonamiIdx(0)
    }
  }, [konamiIdx])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {phase === 'boot' ? (
          <motion.div
            key="boot"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <BootSequence onComplete={() => setPhase('desktop')} />
          </motion.div>
        ) : (
          <motion.div
            key="desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ width: '100%', height: '100%' }}
          >
            {isMobile
              ? <MobileShell theme={theme} setTheme={setTheme} />
              : <Desktop theme={theme} setTheme={setTheme} />
            }
          </motion.div>
        )}
      </AnimatePresence>

      {/* Konami Easter Egg overlay */}
      <AnimatePresence>
        {eggVisible && (
          <motion.div
            className="egg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEggVisible(false)}
          >
            <div className="egg__text">
              {`🎮 CHEAT CODE ACTIVATED 🎮\n\n`}
              {`↑ ↑ ↓ ↓ ← → ← → B A\n\n`}
              {`You found the Easter egg!\n`}
              {`Unlocking secret: Ammar ships clean code\n`}
              {`and never breaks production. 🚀\n\n`}
              {`[ hire.exe has been queued ]`}
            </div>
            <div className="egg__close">Click anywhere to close</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
