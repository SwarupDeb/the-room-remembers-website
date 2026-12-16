import { motion } from 'framer-motion'
import { ExternalLink, Clock } from 'lucide-react'
import Modal from './Modal'
import { gameConfig, isLive } from '../config/gameConfig'

const platforms = [
  {
    id: 'itch',
    name: 'itch.io',
    blurb: 'Play in the browser on the indie games marketplace.',
    url: gameConfig.itchUrl,
    color: '#fa5c5c',
  },
  {
    id: 'crazygames',
    name: 'CrazyGames',
    blurb: 'Play instantly in the browser on CrazyGames.',
    url: gameConfig.crazyGamesUrl,
    color: '#a46bff',
  },
]

function PlatformCard({ p, i }) {
  const live = isLive(p.url)
  const inner = (
    <>
      <span className="absolute inset-x-0 top-0 h-1" style={{ background: p.color }} aria-hidden="true" />
      <span className="text-3xl font-bold text-ink">{p.name}</span>
      <span className="mt-2 block text-mut">{p.blurb}</span>
      <span
        className={`label mt-6 inline-flex items-center gap-2 text-xs ${live ? 'text-gd' : 'text-mut'}`}
      >
        {live ? (
          <>
            Enter here <ExternalLink size={16} aria-hidden="true" />
          </>
        ) : (
          <>
            <Clock size={16} aria-hidden="true" /> Link coming soon
          </>
        )}
      </span>
    </>
  )
  const cls =
    'relative block h-full overflow-hidden border border-line bg-panel p-6 text-left sm:p-8 transition-[transform,border-color,box-shadow] duration-200'
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + i * 0.08, duration: 0.35 }}
    >
      {live ? (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} hover:-translate-y-1 hover:border-gd hover:shadow-[0_20px_50px_-20px_rgba(242,193,78,0.5)]`}
          aria-label={`Play ${gameConfig.gameTitle} on ${p.name} (opens in a new tab)`}
        >
          {inner}
        </a>
      ) : (
        <div className={`${cls} opacity-70`} aria-disabled="true" role="group" aria-label={`${p.name}: link coming soon`}>
          {inner}
        </div>
      )}
    </motion.li>
  )
}

export default function PlatformSelectionModal({ open, onClose }) {
  const anyLive = platforms.some((p) => isLive(p.url))
  return (
    <Modal open={open} onClose={onClose} labelledBy="platform-title">
      <div className="grid-bg p-6 pt-14 sm:p-10">
        <p className="section-kicker mb-2">Choose a platform</p>
        <h2 id="platform-title" className="pixel echo-text text-4xl font-bold sm:text-5xl">
          WHERE WILL YOU ENTER?
        </h2>
        <p className="mt-3 text-mut">Both run in your browser. Nothing to install.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {platforms.map((p, i) => (
            <PlatformCard key={p.id} p={p} i={i} />
          ))}
        </ul>
        {!anyLive && (
          <p className="mt-6 border-l-2 border-gd pl-4 text-sm text-mut">
            The game pages are not published yet. Check back soon.
          </p>
        )}
      </div>
    </Modal>
  )
}
