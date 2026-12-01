import { useEffect, useState } from 'react'
import { motion, animate } from 'framer-motion'
import { ease } from './ui.jsx'
import { profile } from '../data.js'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const c = animate(0, 100, {
      duration: 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    })
    return () => c.stop()
  }, [onDone])

  return (
    <motion.div className="preloader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 1, ease }}>
      <div className="preloader__top mono">
        <span>{profile.name}</span>
        <span>Portfolio © {new Date().getFullYear()}</span>
      </div>
      <div className="preloader__mid">
        <motion.span
          className="preloader__word serif"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1, ease, delay: 0.15 }}
        >
          {n < 50 ? 'Prompting…' : n < 95 ? 'Generating…' : 'Action.'}
        </motion.span>
      </div>
      <div className="preloader__bar">
        <motion.span style={{ scaleX: n / 100 }} />
      </div>
      <div className="preloader__count">
        {String(n).padStart(3, '0')}
      </div>
    </motion.div>
  )
}
