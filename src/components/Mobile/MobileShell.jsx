import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import MobileWindow from './MobileWindow.jsx'
import AboutApp from '../apps/AboutApp.jsx'
import SkillsApp from '../apps/SkillsApp.jsx'
import ProjectsApp from '../apps/ProjectsApp.jsx'
import TimelineApp from '../apps/TimelineApp.jsx'
import TerminalApp from '../apps/TerminalApp.jsx'
import ContactApp from '../apps/ContactApp.jsx'

const ALL_APPS = [
  { id: 'about',    icon: '👤', label: 'About',    color: 'rgba(88,166,255,0.18)',  border: 'rgba(88,166,255,0.4)'  },
  { id: 'skills',   icon: '⚙️', label: 'Skills',   color: 'rgba(63,185,80,0.18)',   border: 'rgba(63,185,80,0.4)'   },
  { id: 'projects', icon: '🗂️', label: 'Projects', color: 'rgba(210,168,255,0.18)', border: 'rgba(210,168,255,0.4)' },
  { id: 'timeline', icon: '📅', label: 'Timeline', color: 'rgba(255,166,87,0.18)',  border: 'rgba(255,166,87,0.4)'  },
  { id: 'terminal', icon: '💻', label: 'Terminal', color: 'rgba(63,185,80,0.18)',   border: 'rgba(63,185,80,0.4)'   },
  { id: 'contact',  icon: '📨', label: 'Contact',  color: 'rgba(248,81,73,0.18)',   border: 'rgba(248,81,73,0.4)'   },
]

const DOCK_IDS = ['about', 'terminal', 'contact']

const THEME_CYCLE = ['dark', 'light', 'cyberpunk']
const THEME_LABELS = { dark: '🌙', light: '☀️', cyberpunk: '⚡' }

function renderApp(id) {
  switch (id) {
    case 'about':    return <AboutApp />
    case 'skills':   return <SkillsApp />
    case 'projects': return <ProjectsApp />
    case 'timeline': return <TimelineApp />
    case 'terminal': return <TerminalApp />
    case 'contact':  return <ContactApp />
    default:         return null
  }
}

export default function MobileShell({ theme, setTheme }) {
  const [activeApp, setActiveApp] = useState(null)
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const h = now.getHours().toString().padStart(2, '0')
      const m = now.getMinutes().toString().padStart(2, '0')
      setTime(`${h}:${m}`)
    }
    tick()
    const id = setInterval(tick, 10000)
    return () => clearInterval(id)
  }, [])

  const cycleTheme = () => {
    const idx = THEME_CYCLE.indexOf(theme)
    setTheme(THEME_CYCLE[(idx + 1) % THEME_CYCLE.length])
  }

  const dockApps = ALL_APPS.filter(a => DOCK_IDS.includes(a.id))

  return (
    <div className="m-shell">
      <div className="m-wallpaper" />

      {/* Status bar */}
      <div className="m-statusbar">
        <span className="m-statusbar__time mono">{time}</span>
        <span className="m-statusbar__os mono">AmmarOS</span>
        <button className="m-theme-btn" onClick={cycleTheme} title={`Switch theme (${theme})`}>
          {THEME_LABELS[theme]}
        </button>
      </div>

      {/* Greeting */}
      <div className="m-greeting">
        <div className="m-greeting__eyebrow mono">Welcome to</div>
        <div className="m-greeting__name">Ammar OS</div>
        <div className="m-greeting__sub mono">Mobile — tap an app to explore</div>
      </div>

      {/* App grid */}
      <div className="m-appgrid">
        {ALL_APPS.map(app => (
          <motion.div
            key={app.id}
            className={`m-appicon${activeApp === app.id ? ' is-open' : ''}`}
            whileTap={{ scale: 0.86 }}
            onClick={() => setActiveApp(app.id)}
          >
            <div
              className="m-appicon__bg"
              style={{ background: app.color, borderColor: app.border }}
            >
              <span className="m-appicon__emoji">{app.icon}</span>
            </div>
            <span className="m-appicon__label">{app.label}</span>
            {activeApp === app.id && <span className="m-appicon__dot" />}
          </motion.div>
        ))}
      </div>

      {/* Dock */}
      <div className="m-dock">
        <div className="m-dock__pill">
          {dockApps.map(app => (
            <motion.button
              key={app.id}
              className="m-dockbtn"
              whileTap={{ scale: 0.86 }}
              onClick={() => setActiveApp(app.id)}
              title={app.label}
            >
              <div
                className="m-dockbtn__bg"
                style={{ background: app.color, borderColor: app.border }}
              >
                <span className="m-appicon__emoji">{app.icon}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Home indicator */}
      <div className="m-home-ind" />

      {/* Scrim — own AnimatePresence so it has a direct keyed child */}
      <AnimatePresence>
        {activeApp && (
          <motion.div
            key="scrim"
            className="m-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveApp(null)}
          />
        )}
      </AnimatePresence>

      {/* Slide-up window — own AnimatePresence so key changes trigger exit+enter */}
      <AnimatePresence>
        {activeApp && (
          <MobileWindow
            key={activeApp}
            app={ALL_APPS.find(a => a.id === activeApp)}
            onClose={() => setActiveApp(null)}
          >
            {renderApp(activeApp)}
          </MobileWindow>
        )}
      </AnimatePresence>
    </div>
  )
}
