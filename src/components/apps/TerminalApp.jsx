import { useState, useRef, useEffect, useCallback } from 'react'

/* ──────────────────────────────────────────────
   Command definitions — returns array of { text, type } lines
   ────────────────────────────────────────────── */
const COMMANDS = {
  help: () => [
    { text: 'AMMAR OS — Available Commands', type: 'system' },
    { text: '', type: 'blank' },
    { text: '  whoami          Who is Ammar?', type: 'out' },
    { text: '  about           Full bio', type: 'out' },
    { text: '  skills          List technical skills', type: 'out' },
    { text: '  experience      Work history', type: 'out' },
    { text: '  projects        View projects', type: 'out' },
    { text: '  education       Education & certifications', type: 'out' },
    { text: '  contact         Contact information', type: 'out' },
    { text: '  ls              List sections', type: 'out' },
    { text: '  clear           Clear terminal', type: 'out' },
    { text: '  matrix          ???', type: 'muted' },
    { text: '  sudo hire ammar  ...', type: 'muted' },
    { text: '', type: 'blank' },
    { text: '  Hint: try the Konami code on the desktop ↑↑↓↓←→←→BA', type: 'muted' },
  ],

  whoami: () => [
    { text: 'Ammar AbuOthman', type: 'success' },
    { text: 'Software Engineer @ Optimum Partners DWC LLC', type: 'out' },
    { text: 'Location : Amman, Jordan', type: 'out' },
    { text: 'Email    : Ammar.AbuOthman@outlook.com', type: 'out' },
    { text: 'Phone    : +962 780335228', type: 'out' },
    { text: 'LinkedIn : linkedin.com/in/ammarabuothman', type: 'info' },
  ],

  about: () => [
    { text: '# About Ammar', type: 'system' },
    { text: '', type: 'blank' },
    { text: 'Frontend engineer with a background in electrical engineering', type: 'out' },
    { text: 'and a genuine love for building clean, performant web interfaces.', type: 'out' },
    { text: '', type: 'blank' },
    { text: 'Currently at Optimum Partners building production-grade Angular', type: 'out' },
    { text: 'applications — responsive layouts, pixel-accurate Figma translations,', type: 'out' },
    { text: 'and modular TypeScript following SOLID principles.', type: 'out' },
    { text: '', type: 'blank' },
    { text: 'The EE → Software path taught me:', type: 'info' },
    { text: '  → Analytical thinking for complex systems', type: 'out' },
    { text: '  → Performance-first mindset', type: 'out' },
    { text: '  → Systematic debugging methodology', type: 'out' },
    { text: '  → Clean technical documentation', type: 'out' },
  ],

  skills: () => [
    { text: '# Technical Skills', type: 'system' },
    { text: '', type: 'blank' },
    { text: 'FRONTEND', type: 'info' },
    { text: '  Angular 17     ██████████████████░░  90%', type: 'out' },
    { text: '  TypeScript     █████████████████░░░  85%', type: 'out' },
    { text: '  JavaScript     ██████████████████░░  88%', type: 'out' },
    { text: '  React          ███████████████░░░░░  75%', type: 'out' },
    { text: '  CSS3/SCSS      ██████████████████░░  88%', type: 'out' },
    { text: '', type: 'blank' },
    { text: 'BACKEND', type: 'info' },
    { text: '  Node.js        ████████████████░░░░  78%', type: 'out' },
    { text: '  Express.js     ███████████████░░░░░  75%', type: 'out' },
    { text: '  Python/FastAPI ██████████████░░░░░░  72%', type: 'out' },
    { text: '  MongoDB        ██████████████░░░░░░  72%', type: 'out' },
    { text: '  REST APIs      █████████████████░░░  85%', type: 'out' },
    { text: '', type: 'blank' },
    { text: 'TOOLS', type: 'info' },
    { text: '  Git/GitHub     ██████████████████░░  88%', type: 'out' },
    { text: '  RxJS           ████████████████░░░░  80%', type: 'out' },
    { text: '  Postman        █████████████████░░░  82%', type: 'out' },
  ],

  experience: () => [
    { text: '# Work Experience', type: 'system' },
    { text: '', type: 'blank' },
    { text: '[2025 – Present]  Software & Quality Engineer', type: 'success' },
    { text: '                  Optimum Partners DWC LLC · Amman, Jordan', type: 'out' },
    { text: '                  Angular 17 · TypeScript · SCSS · Node.js · FastAPI', type: 'muted' },
    { text: '', type: 'blank' },
    { text: '[2023 – 2024]     Customer Service Representative', type: 'out' },
    { text: '                  Extensya Company · Jordan', type: 'muted' },
    { text: '', type: 'blank' },
    { text: '[Jun–Oct 2021]    Engineering Trainee', type: 'out' },
    { text: '                  Hikma Pharmaceuticals · Amman, Jordan', type: 'muted' },
    { text: '                  Low-current systems, CCTV, access control', type: 'muted' },
    { text: '', type: 'blank' },
    { text: '[Mar–Jun 2021]    Engineering Trainee', type: 'out' },
    { text: '                  Izzat Marji Group · Amman, Jordan', type: 'muted' },
    { text: '                  Energy system design, AutoCAD', type: 'muted' },
  ],

  projects: () => [
    { text: '# Projects', type: 'system' },
    { text: '', type: 'blank' },
    { text: '[1] HR Management System', type: 'success' },
    { text: '    Stack  : Angular · TypeScript · Python · FastAPI · REST APIs', type: 'out' },
    { text: '    Type   : Full Stack', type: 'info' },
    { text: '    Details: Comprehensive HR platform — employee management,', type: 'out' },
    { text: '             attendance tracking, payroll, and dashboards.', type: 'out' },
    { text: '', type: 'blank' },
    { text: '[2] Medical Hospital System', type: 'success' },
    { text: '    Stack  : Angular · TypeScript · SCSS · Angular Material', type: 'out' },
    { text: '    Type   : Frontend', type: 'info' },
    { text: '    Details: Patient management, appointment scheduling,', type: 'out' },
    { text: '             and medical records with a responsive Angular UI.', type: 'out' },
  ],

  education: () => [
    { text: '# Education & Certifications', type: 'system' },
    { text: '', type: 'blank' },
    { text: "Bachelor's Degree in Electrical Engineering", type: 'success' },
    { text: '  University : AL-Hussein Technical University (HTU)', type: 'out' },
    { text: '  Location   : Amman, Jordan', type: 'out' },
    { text: '  Period     : February 2018 – February 2023', type: 'out' },
    { text: '  Grade      : 3.05 GPA', type: 'info' },
    { text: '', type: 'blank' },
    { text: 'Certifications:', type: 'info' },
    { text: '  [01/2025]  JS Algorithms & Data Structures Masterclass — Udemy', type: 'out' },
    { text: '  [11/2024]  The Web Developer Bootcamp — Udemy', type: 'out' },
    { text: '  [08/2024]  Full Stack Web Development Pathway — HTUx', type: 'out' },
    { text: '  [06/2023]  Excel Skills for Business — Coursera', type: 'out' },
  ],

  contact: () => [
    { text: '# Contact', type: 'system' },
    { text: '', type: 'blank' },
    { text: '  Email    : Ammar.AbuOthman@outlook.com', type: 'out' },
    { text: '  Phone    : +962 780335228', type: 'out' },
    { text: '  LinkedIn : linkedin.com/in/ammarabuothman', type: 'info' },
    { text: '  Location : Amman, Jordan', type: 'out' },
    { text: '', type: 'blank' },
    { text: '  Status   : Open to full-time & freelance opportunities ✓', type: 'success' },
  ],

  ls: () => [
    { text: 'about/     projects/   skills/', type: 'out' },
    { text: 'timeline/  education/  contact/', type: 'out' },
    { text: 'terminal   README.md', type: 'out' },
  ],

  matrix: () => [
    { text: '01001000 01001001 00100001', type: 'success' },
    { text: '', type: 'blank' },
    { text: 'Wake up, Neo...', type: 'system' },
    { text: 'The Matrix has you.', type: 'warn' },
    { text: 'Follow the white rabbit. 🐇', type: 'out' },
    { text: '', type: 'blank' },
    { text: 'Just kidding. Ammar codes in the real world.', type: 'muted' },
    { text: 'No red pills required — just clean TypeScript.', type: 'muted' },
  ],
}

/* "sudo hire ammar" special command */
const SUDO_OUTPUT = [
  { text: '[sudo] password for recruiter: ████████', type: 'out' },
  { text: 'Verifying credentials...', type: 'muted' },
  { text: '', type: 'blank' },
  { text: 'Installing ammar-abuothman@latest...', type: 'info' },
  { text: '████████████████████████████  100%', type: 'success' },
  { text: '', type: 'blank' },
  { text: '✓ Clean code standards      loaded', type: 'success' },
  { text: '✓ Angular expertise         configured', type: 'success' },
  { text: '✓ TypeScript compiler       ready', type: 'success' },
  { text: '✓ Problem-solving module    active', type: 'success' },
  { text: '✓ Fast learner mode         ENABLED', type: 'success' },
  { text: '✓ Ships on time             ALWAYS', type: 'success' },
  { text: '', type: 'blank' },
  { text: 'Ammar AbuOthman has been successfully hired! 🎉', type: 'system' },
]

const WELCOME = [
  { text: 'AMMAR OS Terminal v1.0.0', type: 'system' },
  { text: 'Type  help  to see available commands.', type: 'muted' },
  { text: '', type: 'blank' },
]

/* Unique key for each output line */
let lineId = 0
const mkLine = (text, type) => ({ id: lineId++, text, type })

export default function TerminalApp() {
  const [lines, setLines] = useState(() => WELCOME.map(l => mkLine(l.text, l.type)))
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  const addLines = useCallback((newLines) => {
    setLines(prev => [...prev, ...newLines.map(l => mkLine(l.text, l.type))])
  }, [])

  const runCommand = useCallback((raw) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    /* Echo the command */
    addLines([{ text: `ammar@os:~$ ${raw.trim()}`, type: 'cmd' }])

    /* Update history */
    setHistory(prev => [raw.trim(), ...prev.slice(0, 49)])
    setHistIdx(-1)

    if (cmd === 'clear') {
      setLines([])
      return
    }

    if (cmd === 'sudo hire ammar') {
      addLines(SUDO_OUTPUT)
      return
    }

    const handler = COMMANDS[cmd]
    if (handler) {
      addLines(handler())
    } else {
      addLines([
        { text: `command not found: ${cmd}`, type: 'err' },
        { text: "Type  help  for a list of commands.", type: 'muted' },
      ])
    }

    addLines([{ text: '', type: 'blank' }])
  }, [addLines])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      runCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHistIdx(prev => {
        const next = Math.min(prev + 1, history.length - 1)
        if (history[next] !== undefined) setInput(history[next])
        return next
      })
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHistIdx(prev => {
        const next = prev - 1
        if (next < 0) { setInput(''); return -1 }
        if (history[next] !== undefined) setInput(history[next])
        return next
      })
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const match = Object.keys(COMMANDS).find(k => k.startsWith(input.trim()))
      if (match) setInput(match)
    }
  }, [input, history, runCommand])

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      <div className="term__out">
        {lines.map(line => (
          <div
            key={line.id}
            className={`term__line term__line--${line.type === 'blank' ? 'blank' : line.type}`}
          >
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="term__input-row">
        <span className="term__ps">ammar@os:~$</span>
        <input
          ref={inputRef}
          className="term__inp"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoFocus
          aria-label="Terminal input"
        />
      </div>
    </div>
  )
}
