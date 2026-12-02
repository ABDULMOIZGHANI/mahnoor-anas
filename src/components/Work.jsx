import { forwardRef, useMemo, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { Footage, Hud, Label, Reveal, easeOut } from './ui.jsx'
import { categories, projects } from '../data.js'

export const fmt = (s = 0) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`

// forwardRef: AnimatePresence (popLayout) measures each card through a ref
const Card = forwardRef(function Card({ p, i, onOpen }, ref) {
  const [hover, setHover] = useState(false)
  return (
    <motion.article
      ref={ref}
      layout
      className="card"
      data-cursor="Play"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7, ease: easeOut, delay: Math.min(i, 8) * 0.04 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onOpen(p)}
    >
      <div className="card__media">
        <div className="card__inner">
          <Footage color="#141416" video={p.preview} poster={p.poster} playing={hover} />
        </div>
        <Hud active={hover} left={p.category.toUpperCase()} right={fmt(p.duration)} />
        {p.lang && <span className="card__lang mono">{p.lang}</span>}
      </div>
      <div className="card__meta">
        <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
        <div className="card__text">
          <h3 className="card__title">{p.title}</h3>
          <p className="muted">{p.client}</p>
        </div>
      </div>
    </motion.article>
  )
})

export default function Work({ onOpen }) {
  const [filter, setFilter] = useState('All')
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)

  return (
    <section className="work section" id="work">
      <div className="work__head">
        <div>
          <Label index={2}>Selected work</Label>
          <Reveal as="h2" className="h2" text="Generated. Edited. *Felt.*" />
        </div>
        <div className="work__count mono">
          <span>{String(list.length).padStart(2, '0')}</span>
          <span className="muted"> / {String(projects.length).padStart(2, '0')} videos</span>
        </div>
      </div>

      <LayoutGroup>
        <div className="filters" role="tablist" aria-label="Filter work by category">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              className={`filter ${filter === c ? 'is-active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {filter === c && (
                <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              <span className="filter__txt">{c}</span>
              <sup className="mono">{count(c)}</sup>
            </button>
          ))}
        </div>

        <motion.div layout className="work__grid">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <Card key={p.slug} p={p} i={i} onOpen={(item) => onOpen(item, list)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  )
}
