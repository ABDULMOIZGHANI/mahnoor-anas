import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Timecode, ease, easeOut } from './ui.jsx'
import { profile } from '../data.js'

const links = [
  { label: 'Work', id: '#work' },
  { label: 'About', id: '#about' },
  { label: 'Services', id: '#services' },
  { label: 'Contact', id: '#contact' },
]

export default function Nav({ scrollTo, ready }) {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 300 && !open)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (id) => {
    setOpen(false)
    setTimeout(() => scrollTo(id), open ? 500 : 0)
  }

  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -100 }}
        animate={{ y: ready && !hidden ? 0 : -100 }}
        transition={{ duration: 0.8, ease: easeOut, delay: ready && !hidden ? 0.1 : 0 }}
      >
        <button className="nav__logo" onClick={() => go(0)} aria-label="Back to top">
          MA<sup>©</sup>
        </button>
        <div className="nav__tc mono">
          <span className="rec-dot" /> TC <Timecode />
        </div>
        <nav className="nav__links">
          {links.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="roll">
              <span data-text={l.label}>{l.label}</span>
            </button>
          ))}
        </nav>
        <button className="nav__cta" onClick={() => go('#contact')}>
          <span className="pulse" /> {profile.availability.split(' ')[0]}
        </button>
        <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <i />
          <i />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}
          >
            {links.map((l, i) => (
              <div className="menu__mask" key={l.id}>
                <motion.button
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ duration: 0.8, ease: easeOut, delay: 0.2 + i * 0.06 }}
                  onClick={() => go(l.id)}
                >
                  <span className="mono">0{i + 1}</span> {l.label}
                </motion.button>
              </div>
            ))}
            <div className="menu__foot mono">
              <span>{profile.email}</span>
              <span>{profile.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
