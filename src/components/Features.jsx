import { Map, ShieldCheck, Swords, Crown, Box, Gauge, Music, Accessibility } from 'lucide-react'
import Reveal, { SectionHead } from './Reveal'
import { features } from '../data/content'

const icons = { Map, ShieldCheck, Swords, Crown, Box, Gauge, Music, Accessibility }

export default function Features({ onPlay }) {
  return (
    <section id="features" className="relative scroll-mt-16 bg-bg2 px-5 py-24 sm:py-32" aria-labelledby="features-title">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="What's inside" title={<span id="features-title">BUILT TO BE REPLAYED</span>} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = icons[f.icon]
            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 0.06} className="border border-line bg-panel p-6">
                <Icon size={28} className="text-gd" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-ink">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-mut">{f.text}</p>
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="mt-20 text-center">
          <p className="pixel echo-text text-3xl text-ink sm:text-4xl">The room remembers everything.</p>
          <p className="pixel mt-2 text-3xl text-gd sm:text-4xl">So should you.</p>
          <button type="button" onClick={onPlay} className="btn btn-gold mt-10 text-lg">
            PLAY NOW
          </button>
        </Reveal>
      </div>
    </section>
  )
}
