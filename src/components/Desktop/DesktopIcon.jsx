import { motion } from 'framer-motion'

export default function DesktopIcon({ emoji, label, isOpen, onClick }) {
  return (
    <motion.div
      className={`dicon${isOpen ? ' open' : ''}`}
      onClick={onClick}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      title={`Open ${label}`}
    >
      <span className="dicon__emoji">{emoji}</span>
      <span className="dicon__label">{label}</span>
    </motion.div>
  )
}
