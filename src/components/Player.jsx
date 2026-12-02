import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Footage, ease, isLight } from './ui.jsx'

/* item: { title, client?, category?, video?, embed?, poster?, w?, h? }
   list: the items you can step through with ← / → (optional) */
export default function Player({ item, list = [], onClose, onChange }) {
  const idx = list.findIndex((p) => p.slug && p.slug === item.slug)
  const canStep = idx > -1 && list.length > 1
  const step = (d) => canStep && onChange(list[(idx + d + list.length) % list.length])

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const ratio = item.w && item.h ? item.w / item.h : 16 / 9
  const vertical = ratio < 1

  return (
    <motion.div
      className="player"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      data-cursor="Close"
    >
      <motion.div
        className={`player__frame ${vertical ? 'is-vertical' : ''}`}
        style={{ '--ratio': ratio }}
        initial={{ clipPath: 'inset(50% 50% 50% 50% round 12px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 12px)' }}
        exit={{ clipPath: 'inset(50% 50% 50% 50% round 12px)' }}
        transition={{ duration: 0.8, ease }}
        onClick={(e) => e.stopPropagation()}
        data-cursor=""
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.slug || item.title}
            className="player__media"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {item.embed ? (
              <iframe src={item.embed} title={item.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            ) : item.video ? (
              <video src={item.video} poster={item.poster} controls autoPlay playsInline />
            ) : (
              <>
                <Footage color={item.color} playing />
                <div className={`player__empty ${isLight(item.color) ? 'is-light' : ''}`}>
                  <span className="mono">Coming soon</span>
                  <p className="serif">{item.title}</p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="player__bar mono" onClick={(e) => e.stopPropagation()} data-cursor="">
        <span className="player__info">
          {canStep && (
            <span className="muted">
              {String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
          )}
          <span>{item.title}</span>
          {item.category && <span className="muted">{item.category}</span>}
        </span>
        <span className="player__ctrl">
          {canStep && (
            <>
              <button onClick={() => step(-1)} aria-label="Previous video">← Prev</button>
              <button onClick={() => step(1)} aria-label="Next video">Next →</button>
            </>
          )}
          <button onClick={onClose}>Close ✕</button>
        </span>
      </div>
    </motion.div>
  )
}
