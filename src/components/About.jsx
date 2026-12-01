import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Counter, Label } from './ui.jsx'
import { about, stats } from '../data.js'

function Word({ children, progress, range, italic }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span style={{ opacity }} className={italic ? 'serif accent' : ''}>
      {children}{' '}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.5'] })
  const words = about.split(' ')

  return (
    <section className="about section" id="about">
      <Label index={1}>About</Label>
      <p className="about__text" ref={ref}>
        {words.map((w, i) => {
          const s = i / words.length
          return (
            <Word key={i} progress={scrollYProgress} range={[s, s + 1 / words.length]} italic={w.startsWith('*')}>
              {w.replace(/\*/g, '')}
            </Word>
          )
        })}
      </p>
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__num">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="stat__label mono">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
