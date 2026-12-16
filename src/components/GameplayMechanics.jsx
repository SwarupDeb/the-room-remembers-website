import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import Reveal, { SectionHead } from './Reveal'
import { mechanics } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/useModal'

const accent = {
  gold: 'text-gd',
  pink: 'text-mg',
  cyan: 'text-cy',
  red: 'text-red',
  green: 'text-grn',
}

// A silent gameplay loop that plays only while on screen.
// With reduced motion it shows the still frame until the player presses play.
function LoopVideo({ src, poster, label }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(reduced)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (visible && !paused) v.play().catch(() => {})
    else v.pause()
  }, [visible, paused])

  return (
    <div className="relative aspect-video overflow-hidden bg-bg">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute bottom-2 right-2 grid h-10 w-10 place-items-center rounded-full bg-bg/75 text-ink transition-colors hover:bg-bg"
        aria-label={paused ? `Play clip: ${label}` : `Pause clip: ${label}`}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  )
}

export default function GameplayMechanics() {
  return (
    <section id="gameplay" className="relative scroll-mt-16 bg-bg2 px-5 py-24 sm:py-32" aria-labelledby="gameplay-title">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHead kicker="How it plays" title={<span id="gameplay-title">YOUR PAST IS YOUR TOOL</span>}>
          Every clip below is the real game, recorded from levels the automated solver finished.
        </SectionHead>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mechanics.map((m, i) => (
            <Reveal as="li" key={m.id} delay={(i % 3) * 0.08} className="flex flex-col border border-line bg-panel">
              <LoopVideo src={m.video} poster={m.poster} label={m.name} />
              <div className="flex-1 p-5">
                <p className={`label text-xs ${accent[m.accent]}`}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-2xl font-bold text-ink">{m.name}</h3>
                <p className="mt-2 leading-relaxed text-mut">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-mut">
          {[
            ['WASD', 'move'],
            ['Space', 'SYNC / DESYNC'],
            ['Q', 'parry'],
            ['E', 'end recording'],
            ['R', 'retry'],
            ['Tab', 'map'],
          ].map(([k, v]) => (
            <span key={k} className="inline-flex items-center gap-2">
              <kbd className="min-w-9 font-bold border border-line bg-bg px-2 py-1 text-center text-ink">{k}</kbd> {v}
            </span>
          ))}
          <span>Touch controls on phones.</span>
        </Reveal>
      </div>
    </section>
  )
}
