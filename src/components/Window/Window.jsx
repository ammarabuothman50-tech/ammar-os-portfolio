import { useRef } from 'react'
import { motion, useDragControls, AnimatePresence } from 'framer-motion'

/**
 * Draggable OS-style window.
 * Drag is only initiated from the title bar (dragControls + dragListener=false).
 * The window starts at the CSS position defined by `defaultX / defaultY` and
 * Framer Motion's internal transform tracks movement from there.
 */
export default function Window({
  isOpen,
  isActive,
  title,
  icon,
  children,
  onClose,
  onMinimize,
  onFocus,
  defaultX = 120,
  defaultY = 60,
  width = 680,
  minH = 420,
}) {
  const dragControls = useDragControls()
  const constraintRef = useRef(null)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`win${isActive ? ' is-active' : ''}`}
          style={{
            position: 'fixed',
            top: defaultY,
            left: defaultX,
            width,
            minHeight: minH,
            maxHeight: 'calc(100vh - 60px)',
            zIndex: isActive ? 200 : 50,
          }}
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 12 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          drag
          dragControls={dragControls}
          dragListener={false}
          dragMomentum={false}
          dragElastic={0}
          onPointerDown={onFocus}
        >
          {/* Title bar — the only drag handle */}
          <div
            className="win__bar"
            onPointerDown={(e) => {
              e.preventDefault()
              dragControls.start(e)
            }}
          >
            <div className="win__controls">
              <button
                className="win__btn win__btn--close"
                title="Close"
                onClick={(e) => { e.stopPropagation(); onClose() }}
              />
              <button
                className="win__btn win__btn--min"
                title="Minimize"
                onClick={(e) => { e.stopPropagation(); onMinimize() }}
              />
              <button className="win__btn win__btn--max" title="Maximize" />
            </div>

            <div className="win__title">
              <span>{icon}</span>
              {title}
            </div>

            {/* Invisible spacer to balance flex layout */}
            <div style={{ width: 54 }} />
          </div>

          {/* Scrollable content */}
          <div className="win__body" ref={constraintRef}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
