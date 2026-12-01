import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Footage, ease, isLight } from './ui.jsx'

export default function Player({ item, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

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
        className="player__frame"
        initial={{ clipPath: 'inset(50% 50% 50% 50% round 12px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 12px)' }}
        exit={{ clipPath: 'inset(50% 50% 50% 50% round 12px)' }}
        transition={{ duration: 0.8, ease }}
        onClick={(e) => e.stopPropagation()}
        data-cursor=""
      >
        {item.embed ? (
          <iframe src={item.embed} title={item.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : item.video ? (
          <video src={item.video} controls autoPlay playsInline />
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
      <div className="player__bar mono">
        <span>{item.title}</span>
        <button onClick={onClose}>Close ✕</button>
      </div>
    </motion.div>
  )
}
