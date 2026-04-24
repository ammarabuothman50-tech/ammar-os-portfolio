# AMMAR OS — Interactive Portfolio

> A fictional developer operating system built as a personal portfolio.
> Every section is a draggable app window. The desktop is yours to explore.

---

## Concept

Instead of a traditional portfolio page, **AMMAR OS** simulates a dark-themed developer
desktop environment. Visitors interact with floating, draggable windows — each one a
different section of Ammar's professional profile.

The concept mirrors how engineers actually work: multiple windows open at once,
a live terminal, apps arranged exactly how you like them.

---

## Tech Stack

| Layer      | Tech                                        |
|------------|---------------------------------------------|
| Framework  | React 18 (Vite)                             |
| Animation  | Framer Motion 11                            |
| Icons      | React Icons 5                               |
| Fonts      | JetBrains Mono · Inter (Google Fonts)       |
| Styling    | Pure CSS with CSS Custom Properties         |
| Build      | Vite 5                                      |

---

## Features

### Core
- **Boot sequence** — BIOS-style terminal boot animation before the desktop loads
- **Draggable windows** — every app window can be dragged by its title bar
- **Window management** — open, minimize, and close each app independently
- **Taskbar** — shows open apps with active indicator and a live clock
- **Three themes** — Dark (default) · Light · Cyberpunk, switchable at any time

### App Windows
| App       | What's inside                                                  |
|-----------|----------------------------------------------------------------|
| About     | System-info sidebar + bio story cards + certifications         |
| Skills    | Animated skill bars organized by category (tabs)               |
| Projects  | Project cards with colored accents and tech tags               |
| Timeline  | Vertical career timeline — click any entry to expand details   |
| Terminal  | Fully interactive with real commands, history, Tab completion  |
| Contact   | Direct links + quick message form                              |

### Easter Eggs
1. **Konami Code** — type ↑ ↑ ↓ ↓ ← → ← → B A on the desktop
2. **`sudo hire ammar`** — run it in the Terminal
3. **`matrix`** — run it in the Terminal

---

## Terminal Commands

```
help          List all commands
whoami        Name, title, contact
about         Full bio
skills        ASCII skill bars
experience    Work history
projects      Project details
education     Degree & certifications
contact       Contact info
ls            List sections
clear         Clear output
matrix        Easter egg
sudo hire ammar  Special response
```

Arrow Up/Down = command history  
Tab = autocomplete

---

## Setup

### Prerequisites
- Node.js 18+ (https://nodejs.org)
- npm 9+

### Install & Run

```bash
# 1. Enter the project folder
cd ammar-os-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
# Output → dist/
```

---

## Folder Structure

```
ammar-os-portfolio/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                 # React entry
    ├── App.jsx                  # Root: boot → desktop, theme, Konami
    ├── data/
    │   └── portfolio.js         # Single source of truth — all content
    ├── styles/
    │   └── globals.css          # CSS custom properties + all component styles
    └── components/
        ├── Boot/
        │   └── BootSequence.jsx # BIOS-style animated boot
        ├── Desktop/
        │   ├── Desktop.jsx      # Desktop layout + window registry
        │   ├── Taskbar.jsx      # Bottom bar + theme switcher + clock
        │   └── DesktopIcon.jsx  # Clickable icons on the desktop
        ├── Window/
        │   └── Window.jsx       # Draggable window frame (Framer Motion)
        └── apps/
            ├── AboutApp.jsx
            ├── SkillsApp.jsx
            ├── ProjectsApp.jsx
            ├── TimelineApp.jsx
            ├── TerminalApp.jsx
            └── ContactApp.jsx
```

---

## Customisation

All content lives in **`src/data/portfolio.js`** — edit that file to update any
text, skills, projects, or experience. No other files need to change.

To add a new app window:
1. Add an entry to the `APPS` array in `Desktop.jsx`
2. Create a component in `src/components/apps/`
3. Add it to the `APP_CONTENT` map in `Desktop.jsx`

---

## License

MIT — feel free to fork and customise for your own portfolio.

---

*Built with React + Framer Motion · Designed for Ammar AbuOthman*
