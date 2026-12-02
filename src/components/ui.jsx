import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

export const ease = [0.76, 0, 0.24, 1]
export const easeOut = [0.16, 1, 0.3, 1]

/* Running SMPTE timecode — HH:MM:SS:FF @ 25fps */
export function Timecode({ running = true, className = '' }) {
  const [tc, setTc] = useState('00:00:00:00')
  const start = useRef(performance.now())
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const f = Math.floor(((performance.now() - start.current) / 1000) * 25)
      const ff = f % 25
      const s = Math.floor(f / 25)
      const p = (n) => String(n).padStart(2, '0')
      setTc(`${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(ff)}`)
    }, 40)
    return () => clearInterval(id)
  }, [running])
  return <span className={`mono ${className}`}>{tc}</span>
}

/* Word-by-word mask reveal. Wrap a word in *asterisks* to make it serif-italic. */
export function Reveal({ text, as: Tag = 'span', className = '', delay = 0, start, once = true, stagger = 0.06 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '-10% 0px' })
  const show = start === undefined ? inView : start && inView
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {words.map((w, i) => {
        const italic = w.startsWith('*')
        const clean = w.replace(/\*/g, '')
        return (
          <Fragment key={i}>
            <span className="reveal__mask">
              <motion.span
                className={`reveal__word ${italic ? 'serif' : ''}`}
                initial={{ y: '110%' }}
                animate={show ? { y: '0%' } : { y: '110%' }}
                transition={{ duration: 1, ease: easeOut, delay: delay + i * stagger }}
              >
                {clean}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        )
      })}
    </Tag>
  )
}

export function Label({ index, children }) {
  return (
    <div className="label">
      <span className="mono">({String(index).padStart(2, '0')})</span>
      <span>{children}</span>
    </div>
  )
}

export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2, ease: easeOut, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n}
      {suffix && <span className="accent">{suffix}</span>}
    </span>
  )
}

export const isLight = (hex = '#000') => {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b > 150
}

/* Flat video frame. Shows a real video/poster when given, otherwise a clean solid frame. */
export function Footage({ color = '#1C1C1F', video, poster, playing = false, label }) {
  const vref = useRef(null)
  useEffect(() => {
    const v = vref.current
    if (!v) return
    if (playing) v.play().catch(() => {})
    else v.pause()
  }, [playing])
  return (
    <div className={`footage ${isLight(color) ? 'is-light' : ''} ${playing ? 'is-playing' : ''}`} style={{ '--bg': color }}>
      {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
      {video && <video ref={vref} src={video} muted loop playsInline preload="none" />}
      {!video && !poster && label && <span className="footage__label serif">{label}</span>}
      <span className="footage__scrub">
        <i />
      </span>
    </div>
  )
}

/* Viewfinder corners + HUD */
export function Hud({ active, left = 'REC', right = '4K · 25p', light = false }) {
  return (
    <div className={`hud ${active ? 'is-active' : ''} ${light ? 'is-light' : ''}`} aria-hidden>
      <i className="hud__c hud__c--tl" />
      <i className="hud__c hud__c--tr" />
      <i className="hud__c hud__c--bl" />
      <i className="hud__c hud__c--br" />
      <span className="hud__tl mono">
        <b className="rec-dot" /> {left}
      </span>
      <span className="hud__tr mono">{right}</span>
      <span className="hud__bl mono">
        <Timecode running={active} />
      </span>
    </div>
  )
}
