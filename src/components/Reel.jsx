import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Footage, Hud } from './ui.jsx'
import { profile } from '../data.js'

export default function Reel({ onPlay }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1])
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(12% 8% 12% 8% round 24px)', 'inset(0% 0% 0% 0% round 10px)'])

  return (
    <section className="reel" id="reel" ref={ref}>
      <div className="reel__head mono">
        <span>AI Showreel</span>
        <span className="muted">2026 — 01:30</span>
      </div>
      <motion.div className="reel__frame" style={{ scale, clipPath: clip }} data-cursor="Play" onClick={onPlay}>
        <Footage color="#161618" video={profile.showreel.video} playing />
        <Hud active left="REC" right="4K · 25P" />
        <div className="reel__title">
          Show<span className="serif">reel</span>
        </div>
        <div className="reel__play">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
