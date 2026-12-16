import { motion } from 'framer-motion'
import { Play, Clapperboard, ChevronDown, Globe } from 'lucide-react'
import { gameConfig } from '../config/gameConfig'

const rise = (d) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Hero({ onPlay, onTrailer }) {
  return (
    <section id="top" className="scan relative flex min-h-[100svh] items-center overflow-hidden" aria-label="Introduction">
      <motion.picture
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: 'easeOut' }}
      >
        <source media="(max-width: 960px)" srcSet={gameConfig.heroImageSmallPath} />
        <img
          src={gameConfig.heroImagePath}
          alt=""
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </motion.picture>
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/55 to-bg" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(7,8,13,0.85)_80%)]" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-24 pb-28 text-center">
        <motion.p {...rise(0.1)} className="section-kicker mb-5">A time-loop puzzle game</motion.p>
        <motion.h1 {...rise(0.25)} className="mx-auto">
          <span className="sr-only">{gameConfig.gameTitle}</span>
          <img
            src={gameConfig.logoPath}
            alt=""
            width="1200"
            height="420"
            className="mx-auto w-[min(92vw,720px)] drop-shadow-[0_8px_40px_rgba(0,0,0,0.8)]"
          />
        </motion.h1>
        <motion.p {...rise(0.45)} className="mx-auto mt-6 max-w-2xl text-lg text-ink/90 sm:text-xl md:text-2xl">
          {gameConfig.tagline}
        </motion.p>
        <motion.div {...rise(0.6)} className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <button type="button" onClick={onPlay} className="btn btn-gold text-lg">
            <Play size={20} aria-hidden="true" /> PLAY NOW
          </button>
          <button type="button" onClick={onTrailer} className="btn btn-ghost text-lg">
            <Clapperboard size={20} aria-hidden="true" /> WATCH TRAILER
          </button>
        </motion.div>
        <motion.p {...rise(0.75)} className="mt-6 inline-flex items-center gap-2 text-sm text-mut">
          <Globe size={16} aria-hidden="true" /> Runs in your browser. No download needed.
        </motion.p>
      </div>

      <a
        href="#trailer"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-mut hover:text-ink"
        aria-label="Scroll to the trailer"
      >
        <span className="label text-[0.7rem]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown size={22} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  )
}
