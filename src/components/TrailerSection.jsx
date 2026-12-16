import { Play } from 'lucide-react'
import { SectionHead } from './Reveal'
import Reveal from './Reveal'
import { gameConfig } from '../config/gameConfig'

export default function TrailerSection({ onTrailer }) {
  return (
    <section id="trailer" className="relative scroll-mt-16 px-5 py-24 sm:py-32" aria-labelledby="trailer-title">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Official trailer" title={<span id="trailer-title">SEE IT REMEMBER</span>}>
          Forty seconds of loops, Echoes and Sentinels, cut from real gameplay.
        </SectionHead>
        <Reveal>
          <button
            type="button"
            onClick={onTrailer}
            className="group relative block aspect-video w-full overflow-hidden border border-line bg-panel shadow-[0_30px_80px_-20px_rgba(56,214,255,0.25)]"
            aria-label="Play the trailer"
          >
            <img
              src={gameConfig.trailerPoster}
              alt="Trailer still: the title card of The Room Remembers"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-bg/35 transition-colors group-hover:bg-bg/20" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gd text-[#160f00] shadow-[0_0_0_10px_rgba(242,193,78,0.2)] transition-transform group-hover:scale-110 sm:h-24 sm:w-24">
              <Play size={36} className="ml-1" fill="currentColor" aria-hidden="true" />
            </span>
            <span className="label absolute bottom-4 left-4 text-xs text-ink/90">Play trailer · 0:42</span>
          </button>
        </Reveal>
      </div>
    </section>
  )
}
