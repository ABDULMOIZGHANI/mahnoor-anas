import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import Preloader from './components/Preloader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Reel from './components/Reel.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Work from './components/Work.jsx'
import Languages from './components/Languages.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Player from './components/Player.jsx'
import { categories, profile, tools } from './data.js'

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  return <motion.div className="scrollbar" style={{ scaleX }} aria-hidden />
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [playing, setPlaying] = useState(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
    lenisRef.current = lenis
    lenis.stop()
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (loaded && !playing) lenis.start()
    else lenis.stop()
  }, [loaded, playing])

  const scrollTo = useCallback((target) => {
    lenisRef.current?.scrollTo(target, { offset: 0, duration: 1.6 })
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">{!loaded && <Preloader onDone={() => setLoaded(true)} />}</AnimatePresence>
      <Cursor />
      <ScrollBar />
      <div className="grain-overlay" aria-hidden />
      <Nav scrollTo={scrollTo} ready={loaded} />
      <main>
        <Hero ready={loaded} scrollTo={scrollTo} />
        <Reel
          onPlay={() =>
            profile.showreel.video || profile.showreel.embed
              ? setPlaying({ item: { title: 'Showreel 2026', ...profile.showreel, color: '#161618' }, list: [] })
              : scrollTo('#work')
          }
        />
        <Marquee items={[...categories, 'Higgsfield', 'Seedance', 'Kling']} />
        <About />
        <Work onOpen={(item, list) => setPlaying({ item, list })} />
        <Languages />
        <Services />
        <Process />
        <Marquee items={tools} small reverse />
        <Contact />
      </main>
      <div className="footer-wrap">
        <Footer scrollTo={scrollTo} />
      </div>
      <AnimatePresence>
        {playing && (
          <Player
            item={playing.item}
            list={playing.list}
            onClose={() => setPlaying(null)}
            onChange={(item) => setPlaying((p) => ({ ...p, item }))}
          />
        )}
      </AnimatePresence>
    </>
  )
}
