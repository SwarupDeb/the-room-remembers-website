
import { useEffect, useState } from 'react'
import { Menu, X, Play } from 'lucide-react'
import { gameConfig } from '../config/gameConfig'

const links = [
  { href: '#trailer', label: 'Trailer' },
  { href: '#world', label: 'The World' },
  { href: '#gameplay', label: 'Gameplay' },
  { href: '#gallery', label: 'Screenshots' },
  { href: '#features', label: 'Features' },
]

export default function Navbar({ onPlay }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKey)

    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-bg/90 backdrop-blur-md border-b border-line'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6"
        aria-label="Main"
      >
        {/* Game logo */}
        <a
          href="#top"
          className="flex items-center gap-2"
          aria-label={`${gameConfig.gameTitle}, back to top`}
        >
          <img
            src={gameConfig.logoPath}
            alt={gameConfig.gameTitle}
            width="132"
            height="46"
            className="h-9 w-auto object-contain"
            onError={(e) => {
              console.error('Navbar logo failed to load:', e.currentTarget.src)
            }}
          />
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[0.95rem] font-bold text-mut transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPlay}
            className="btn btn-gold !min-h-0 !px-4 !py-2 text-sm"
          >
            <Play size={16} aria-hidden="true" />
            PLAY NOW
          </button>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {open && (
        <ul
          id="mobile-menu"
          className="border-t border-line px-4 pb-4 lg:hidden"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg font-bold text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
