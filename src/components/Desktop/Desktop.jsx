import { useState, useCallback } from 'react'
import DesktopIcon from './DesktopIcon.jsx'
import Taskbar from './Taskbar.jsx'
import Window from '../Window/Window.jsx'
import AboutApp from '../apps/AboutApp.jsx'
import SkillsApp from '../apps/SkillsApp.jsx'
import ProjectsApp from '../apps/ProjectsApp.jsx'
import TimelineApp from '../apps/TimelineApp.jsx'
import TerminalApp from '../apps/TerminalApp.jsx'
import ContactApp from '../apps/ContactApp.jsx'

/* App registry: icon, label, size, default position */
const APPS = [
  { id: 'about',    icon: '👤', label: 'About',     width: 700, minH: 460, defaultX: 90,  defaultY: 50  },
  { id: 'skills',   icon: '⚙️', label: 'Skills',    width: 600, minH: 440, defaultX: 130, defaultY: 60  },
  { id: 'projects', icon: '🗂️', label: 'Projects',  width: 740, minH: 480, defaultX: 100, defaultY: 55  },
  { id: 'timeline', icon: '📅', label: 'Timeline',  width: 620, minH: 460, defaultX: 110, defaultY: 65  },
  { id: 'terminal', icon: '💻', label: 'Terminal',  width: 680, minH: 420, defaultX: 120, defaultY: 45  },
  { id: 'contact',  icon: '📨', label: 'Contact',   width: 560, minH: 440, defaultX: 140, defaultY: 70  },
]

const APP_CONTENT = {
  about:    <AboutApp />,
  skills:   <SkillsApp />,
  projects: <ProjectsApp />,
  timeline: <TimelineApp />,
  terminal: <TerminalApp />,
  contact:  <ContactApp />,
}

export default function Desktop({ theme, setTheme }) {
  const [openApps, setOpenApps] = useState(['terminal']) // terminal open by default
  const [activeApp, setActiveApp] = useState('terminal')

  const openApp = useCallback((id) => {
    setOpenApps(prev => prev.includes(id) ? prev : [...prev, id])
    setActiveApp(id)
  }, [])

  const closeApp = useCallback((id) => {
    setOpenApps(prev => prev.filter(a => a !== id))
    setActiveApp(prev => prev === id ? null : prev)
  }, [])

  const minimizeApp = useCallback((id) => {
    setOpenApps(prev => prev.filter(a => a !== id))
    setActiveApp(null)
  }, [])

  const focusApp = useCallback((id) => {
    setActiveApp(id)
  }, [])

  return (
    <div className="desktop">
      {/* Dot-grid wallpaper */}
      <div className="desktop__bg" />

      {/* Desktop icons on the left */}
      <div className="desktop__icons">
        {APPS.map(app => (
          <DesktopIcon
            key={app.id}
            emoji={app.icon}
            label={app.label}
            isOpen={openApps.includes(app.id)}
            onClick={() => openApp(app.id)}
          />
        ))}
      </div>

      {/* Render each app window */}
      {APPS.map(app => (
        <Window
          key={app.id}
          isOpen={openApps.includes(app.id)}
          isActive={activeApp === app.id}
          title={app.label}
          icon={app.icon}
          width={app.width}
          minH={app.minH}
          defaultX={app.defaultX}
          defaultY={app.defaultY}
          onClose={() => closeApp(app.id)}
          onMinimize={() => minimizeApp(app.id)}
          onFocus={() => focusApp(app.id)}
        >
          {APP_CONTENT[app.id]}
        </Window>
      ))}

      {/* Taskbar */}
      <Taskbar
        apps={APPS}
        openApps={openApps}
        activeApp={activeApp}
        theme={theme}
        setTheme={setTheme}
        onAppClick={(id) => {
          if (!openApps.includes(id)) {
            openApp(id)
          } else {
            focusApp(id)
          }
        }}
      />
    </div>
  )
}
