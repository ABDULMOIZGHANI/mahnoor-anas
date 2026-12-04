import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Label, Reveal, ease } from './ui.jsx'
import { services } from '../data.js'

export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section className="services section" id="services">
      <div className="section__head">
        <Label index={3}>Services</Label>
        <Reveal as="h2" className="h2" text="From prompt to *final* cut." />
      </div>
      <ul className="svc">
        {services.map((s, i) => {
          const active = open === i
          return (
            <li key={s.title} className={`svc__item ${active ? 'is-open' : ''}`}>
              <button className="svc__head" onClick={() => setOpen(active ? -1 : i)} aria-expanded={active}>
                <span className="svc__num mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc__title">{s.title}</span>
                <span className="svc__icon">
                  <i />
                  <i />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    className="svc__body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease }}
                  >
                    <div className="svc__content">
                      <p>{s.text}</p>
                      <div className="svc__tags">
                        {s.tags.map((t) => (
                          <span className="chip" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
