import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { Footage, Hud, Label, Reveal, isLight } from './ui.jsx'
import { projects } from '../data.js'

function useIsMobile() {
  const q = '(max-width: 760px)'
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useLayoutEffect(() => {
    const mq = window.matchMedia(q)
    const f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return m
}

function Card({ p, i, onOpen }) {
  const [hover, setHover] = useState(false)
  const light = isLight(p.color)
  return (
    <article
      className="card"
      data-cursor="Play"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onOpen(p)}
    >
      <div className="card__media">
        <div className="card__inner">
          <Footage color={p.color} video={p.preview} poster={p.poster} playing={hover} label={p.title} />
        </div>
        <Hud active={hover} light={light} left={p.category.toUpperCase()} right={p.year} />
      </div>
      <div className="card__meta">
        <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
        <div className="card__text">
          <h3 className="card__title">{p.title}</h3>
          <p className="muted">
            {p.client} · {p.role}
          </p>
        </div>
      </div>
    </article>
  )
}

export default function Work({ onOpen, scrollTo }) {
  const mobile = useIsMobile()
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [dist, setDist] = useState(0)
  const [active, setActive] = useState(1)

  useLayoutEffect(() => {
    if (mobile) return
    const measure = () => {
      const t = trackRef.current
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [mobile])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(projects.length, Math.max(1, Math.ceil(v * projects.length) || 1)))
  })

  const head = (
    <div className="work__head">
      <div>
        <Label index={2}>Selected work</Label>
        <Reveal as="h2" className="h2" text="Generated. Edited. *Felt.*" />
      </div>
      {!mobile && (
        <div className="work__count mono">
          <span>{String(active).padStart(2, '0')}</span>
          <span className="muted"> / {String(projects.length).padStart(2, '0')}</span>
        </div>
      )}
    </div>
  )

  const cards = projects.map((p, i) => <Card key={p.title} p={p} i={i} onOpen={onOpen} />)

  if (mobile) {
    return (
      <section className="work section" id="work">
        {head}
        <div className="work__list">{cards}</div>
      </section>
    )
  }

  return (
    <section className="work work--h" id="work" ref={sectionRef} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="work__sticky">
        {head}
        <motion.div className="work__track" ref={trackRef} style={{ x }}>
          {cards}
          <button className="card card--more" onClick={() => scrollTo('#contact')} data-cursor="Talk">
            <span className="card--more__in">
              <span className="mono muted">More on request</span>
              <span className="card--more__big">
                Your project <span className="serif">next?</span>
              </span>
              <span className="card--more__arrow">→</span>
            </span>
          </button>
        </motion.div>
        <div className="work__bar">
          <motion.i style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  )
}
