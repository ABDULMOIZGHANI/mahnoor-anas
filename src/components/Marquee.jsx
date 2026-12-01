import { useRef } from 'react'
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/* Infinite marquee whose speed + direction react to scroll velocity. */
export default function Marquee({ items, small = false, reverse = false, base = 2.2 }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false })
  const skew = useTransform(smooth, [-2000, 2000], [8, -8])
  const dir = useRef(reverse ? -1 : 1)

  useAnimationFrame((_, delta) => {
    let move = dir.current * base * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = reverse ? 1 : -1
    else if (f > 0) dir.current = reverse ? -1 : 1
    move += dir.current * move * f
    baseX.set(baseX.get() + move)
  })
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`)

  const row = [...items, ...items]
  return (
    <div className={`marquee ${small ? 'marquee--small' : ''}`}>
      <motion.div className="marquee__track" style={{ x, skewX: small ? 0 : skew }}>
        {[0, 1, 2, 3].map((k) => (
          <div className="marquee__group" key={k} aria-hidden={k > 0}>
            {row.map((t, i) => (
              <span className="marquee__item" key={i}>
                <span className={i % 2 ? 'serif' : ''}>{t}</span>
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
