
import Reveal from './Reveal'
import { memories, worlds } from '../data/content'

// GitHub Pages compatible asset path.
const BASE = import.meta.env.BASE_URL

const getAssetPath = (path) => {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path
  return `${BASE}${path.replace(/^\/+/, '')}`
}

export default function AboutGame() {
  const anchorImage = getAssetPath(
    'assets/screenshots/anchor-scar-bell-garden-1600.webp'
  )

  const anchorImageSmall = getAssetPath(
    'assets/screenshots/anchor-scar-bell-garden-800.webp'
  )

  return (
    <section
      id="world"
      className="relative scroll-mt-16 overflow-hidden px-5 py-24 sm:py-32"
      aria-labelledby="world-title"
    >
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-acc/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cy/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* Story content */}
        <div>
          <Reveal>
            <p className="section-kicker mb-3">
              The story
            </p>

            <h2
              id="world-title"
              className="pixel echo-text text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
            >
              A WORLD THAT REMEMBERS.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">

              <p>
                You are the Visitor, and the rooms you enter remember
                everything you do in them. Every room gives you twelve
                seconds. Then time folds back, and the person you were
                a moment ago walks the same path again as your Echo.
              </p>

              <p>
                Nothing is wiped clean. Where you and your Echo meet
                on a Fault Line, the room scars: a bridge that stays,
                a wall that will not move, a rift that cost you a life.
                Fail, and the scars are still there when you try again.
              </p>

              <p>
                Guarding it all is the Watch, an order of Sentinels
                that wake three seconds into every loop. Learn the room,
                use your past self, and find the way out.
              </p>

            </div>
          </Reveal>
        </div>

        {/* Anchor Scar image */}
        <Reveal delay={0.15}>
          <figure className="relative">
            <img
              src={anchorImage}
              srcSet={`
                ${anchorImageSmall} 800w,
                ${anchorImage} 1600w
              `}
              sizes="(max-width: 1024px) 92vw, 560px"
              alt="The Visitor meets their Echo on a golden Fault Line, forming an Anchor scar in Bell Garden"
              loading="lazy"
              onError={(e) => {
                console.error(
                  'Anchor Scar image failed to load:',
                  e.currentTarget.src
                )
              }}
              className="w-full border border-line"
            />

            <span
              className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-gd/40"
              aria-hidden="true"
            />

            <figcaption className="mt-3 text-sm text-mut">
              An Anchor forms where you meet your Echo. It stays.
            </figcaption>
          </figure>
        </Reveal>

      </div>

      {/* Memory fragments */}
      <div className="relative mx-auto mt-20 max-w-6xl">
        <Reveal>
          <p className="section-kicker mb-6 text-center !text-gd">
            Memories found in the rooms
          </p>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-3">
          {memories.map((m, i) => (
            <Reveal as="li" key={m.world} delay={i * 0.08}>
              <blockquote className="h-full border border-line bg-panel/70 p-6">
                <p className="pixel text-xl leading-snug text-ink">
                  {m.line.split(' | ').map((l, j) => (
                    <span key={j} className="block">
                      {l}
                    </span>
                  ))}
                </p>

                <footer className="mt-4 text-sm text-mut">
                  {m.world}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Twenty worlds */}
      <div className="relative mx-auto mt-20 max-w-6xl">
        <Reveal>
          <h3 className="pixel text-center text-2xl text-ink sm:text-3xl">
            Twenty worlds.{' '}
            <span className="text-gd">
              One hundred rooms.
            </span>
          </h3>
        </Reveal>

        <Reveal delay={0.1}>
          <ol
            className="mt-8 flex flex-wrap justify-center gap-2"
            aria-label="The twenty worlds, in order"
          >
            {worlds.map((w, i) => (
              <li
                key={w}
                className={`border px-3 py-1.5 text-sm ${
                  i === worlds.length - 1
                    ? 'border-gd/60 text-gd'
                    : 'border-line text-mut'
                }`}
              >
                <span className="text-ink/40">
                  {String(i + 1).padStart(2, '0')}
                </span>{' '}
                {w}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

    </section>
  )
}
