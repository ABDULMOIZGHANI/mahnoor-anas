import { motion } from 'framer-motion'
import { Label, Reveal, easeOut } from './ui.jsx'
import { languages } from '../data.js'

export default function Languages() {
  return (
    <section className="langs section">
      <div className="section__head">
        <Label index={3}>Languages</Label>
        <Reveal as="h2" className="h2" text="One editor. *Four* languages." />
        <p className="section__sub muted">
          Interviews, voice-overs and subtitles cut by someone who actually understands every word — no lost nuance, no
          awkward timing.
        </p>
      </div>
      <ul className="langs__list">
        {languages.map((l, i) => (
          <motion.li
            key={l.code}
            className="lang"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, ease: easeOut, delay: i * 0.08 }}
          >
            <span className="lang__code mono">{l.code}</span>
            <span className="lang__word">
              <span className="lang__a">{l.name}</span>
              <span className="lang__b serif">{l.hello}</span>
            </span>
            <span className="lang__arrow">↗</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
