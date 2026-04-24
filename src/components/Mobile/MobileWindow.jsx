import { useRef } from 'react'
import { motion, useMotionValue, animate as fmAnimate } from 'framer-motion'

export default function MobileWindow({ app, children, onClose }) {
  const y = useMotionValue(0)
  const startY = useRef(0)
  const dragging = useRef(false)

  const onPtrDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    startY.current = e.clientY
    dragging.current = true
  }

  const onPtrMove = (e) => {
    if (!dragging.current) return
    const dy = e.clientY - startY.current
    if (dy > 0) y.set(dy)
  }

  const onPtrUp = (e) => {
    if (!dragging.current) return
    dragging.current = false
    const dy = e.clientY - startY.current
    if (dy > 120) {
      onClose()
    } else {
      fmAnimate(y, 0, { type: 'spring', stiffness: 400, damping: 30 })
    }
  }

  return (
    <motion.div
      className="m-window"
      style={{ y }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
    >
      <div
        className="m-window__handle-zone"
        onPointerDown={onPtrDown}
        onPointerMove={onPtrMove}
        onPointerUp={onPtrUp}
        onPointerCancel={onPtrUp}
      >
        <div className="m-window__handle" />
        <div className="m-window__bar">
          <div className="m-window__title">
            <span>{app.icon}</span>
            {app.label}
          </div>
          <button
            className="m-window__close"
            onClick={(e) => { e.stopPropagation(); onClose() }}
          >
            ✕
          </button>
        </div>
      </div>

      <div className="m-window__body">
        {children}
      </div>
    </motion.div>
  )
}
