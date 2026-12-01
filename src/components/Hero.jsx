import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, easeOut } from './ui.jsx'
import { profile } from '../data.js'

function Letters({ text, start, delay = 0, className = '' }) {
  return (
    <span className={`hero__line ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span className="hero__mask" key={i} aria-hidden>
          <motion.span
            initial={{ y: '105%', rotate: 6 }}
            animate={start ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: 1.2, ease: easeOut, delay: delay + i * 0.045 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ ready, scrollTo }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const fade = (d) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease: easeOut, delay: d },
  })

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__inner" style={{ y, opacity }}>
        <div className="hero__meta">
          <motion.div {...fade(0.9)}>
            <span className="muted">Role</span>
            <span>
              {profile.role} · {profile.years} yrs
            </span>
          </motion.div>
          <motion.div {...fade(1)}>
            <span className="muted">Expert in</span>
            <span>{profile.expertise}</span>
          </motion.div>
          <motion.div {...fade(1.1)}>
            <span className="muted">Languages</span>
            <span>EN · FR · NL · DE</span>
          </motion.div>
          <motion.div {...fade(1.2)} className="hero__status">
            <span className="pulse" />
            <span>{profile.availability}</span>
          </motion.div>
        </div>

        <h1 className="hero__title">
          <Letters text={profile.first} start={ready} delay={0.1} />
          <span className="hero__row2">
            <motion.span
              className="hero__pill"
              initial={{ width: 0, opacity: 0 }}
              animate={ready ? { width: 'var(--pill-w)', opacity: 1 } : {}}
              transition={{ duration: 1.2, ease: easeOut, delay: 0.7 }}
              data-cursor="Reel"
              onClick={() => scrollTo('#reel')}
            >
              <span className="hero__pill-in">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
                </svg>
                <span className="mono">Reel</span>
              </span>
            </motion.span>
            <Letters text={profile.last} start={ready} delay={0.45} className="serif" />
          </span>
        </h1>

        <div className="hero__bottom">
          <Reveal as="p" className="hero__intro" text={profile.intro} start={ready} delay={0.9} stagger={0.02} />
          <motion.button className="hero__scroll" onClick={() => scrollTo('#reel')} {...fade(1.4)}>
            <span className="mono">Scroll</span>
            <span className="hero__scroll-line" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}
