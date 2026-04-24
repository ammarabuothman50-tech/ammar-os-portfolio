import { useState, useEffect } from 'react'

const THEME_OPTIONS = [
  { id: 'dark',      label: '🌙', title: 'Dark' },
  { id: 'light',     label: '☀️', title: 'Light' },
  { id: 'cyberpunk', label: '⚡', title: 'Cyberpunk' },
]

export default function Taskbar({ apps, openApps, activeApp, theme, setTheme, onAppClick }) {
  const [time, setTime] = useState('')

  /* Live clock */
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

  return (
    <div className="taskbar">
      <div className="taskbar__brand">
        <span className="taskbar__dot" />
        AMMAR OS
      </div>

      <div className="taskbar__sep" />

      <div className="taskbar__apps">
        {apps.map(app => (
          <button
            key={app.id}
            className={`taskbar__app-btn${openApps.includes(app.id) ? (activeApp === app.id ? ' is-active' : ' is-active') : ''}`}
            onClick={() => onAppClick(app.id)}
            style={{ display: openApps.includes(app.id) ? 'flex' : 'none' }}
          >
            <span className="taskbar__app-icon">{app.icon}</span>
            {app.label}
          </button>
        ))}
      </div>

      <div className="taskbar__right">
        <div className="theme-btns">
          {THEME_OPTIONS.map(opt => (
            <button
              key={opt.id}
              className={`theme-btn${theme === opt.id ? ' is-active' : ''}`}
              title={opt.title}
              onClick={() => setTheme(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="taskbar__sep" />
        <div className="taskbar__clock">{time}</div>
      </div>
    </div>
  )
}
