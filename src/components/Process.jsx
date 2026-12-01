import { motion } from 'framer-motion'
import { Label, Reveal, easeOut } from './ui.jsx'
import { process } from '../data.js'

export default function Process() {
  return (
    <section className="process section">
      <div className="section__head">
        <Label index={5}>Process</Label>
        <Reveal as="h2" className="h2" text="From idea to *upload.*" />
      </div>
      <div className="process__grid">
        {process.map((p, i) => (
          <motion.div
            className="step"
            key={p.step}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1, ease: easeOut, delay: i * 0.1 }}
          >
            <div className="step__top">
              <span className="mono muted">Step {String(i + 1).padStart(2, '0')}</span>
              <span className="step__bar">
                <motion.i
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: easeOut, delay: 0.3 + i * 0.15 }}
                />
              </span>
            </div>
            <h3 className="step__title serif">{p.step}</h3>
            <p className="muted">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
