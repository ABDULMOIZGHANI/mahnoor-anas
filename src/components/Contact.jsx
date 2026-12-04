import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Label, Reveal } from './ui.jsx'
import { profile } from '../data.js'

function Magnetic({ children, className, href }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.a ref={ref} href={href} className={className} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={reset}>
      {children}
    </motion.a>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="contact section" id="contact">
      <Label index={5}>Contact</Label>
      <h2 className="contact__title">
        <Reveal text="Got footage?" />
        <br />
        <Reveal text="Let’s *cut* it." delay={0.15} />
      </h2>
      <div className="contact__row">
        <Magnetic className="contact__btn" href={`mailto:${profile.email}`}>
          <span>Start a project</span>
          <span className="contact__btn-arrow">→</span>
        </Magnetic>
        <button className="contact__email" onClick={copy} data-cursor={copied ? 'Copied' : 'Copy'}>
          <span className="muted mono">{copied ? 'Copied to clipboard ✓' : 'Or email directly'}</span>
          <span className="contact__email-addr">{profile.email}</span>
        </button>
      </div>
      <div className="socials">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="roll">
            <span data-text={s.label}>{s.label}</span> <em>↗</em>
          </a>
        ))}
      </div>
    </section>
  )
}
