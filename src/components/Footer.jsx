
import {
  PlaySquare,
  Camera,
  MessageCircle,
  Mail,
  Gamepad2,
} from 'lucide-react'

import { gameConfig, isLive } from '../config/gameConfig'

const BASE = import.meta.env.BASE_URL

export default function Footer() {
  const {
    socialLinks: s,
    itchUrl,
    crazyGamesUrl,
    contactEmail,
  } = gameConfig

  const links = [
    { href: itchUrl, label: 'itch.io', Icon: Gamepad2 },
    { href: crazyGamesUrl, label: 'CrazyGames', Icon: Gamepad2 },
    { href: s.youtube, label: 'YouTube', Icon: PlaySquare },
    { href: s.instagram, label: 'Instagram', Icon: Camera },
    { href: s.discord, label: 'Discord', Icon: MessageCircle },
  ].filter((l) => isLive(l.href))

  return (
    <footer className="border-t border-line px-5 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">

        {/* Game branding */}
        <div>
          <a href={`${BASE}`} aria-label="Back to homepage">
            <img
              src={gameConfig.logoPath}
              alt={gameConfig.gameTitle}
              width="200"
              height="70"
              className="mx-auto h-14 w-auto object-contain md:mx-0"
              loading="lazy"
              onError={(e) => {
                console.error('Footer logo failed to load:', e.currentTarget.src)
              }}
            />
          </a>

          <p className="mt-4 text-sm text-mut">
            {gameConfig.credit}
          </p>
        </div>

        {/* Footer navigation */}
        <nav
          aria-label="Footer"
          className="flex flex-col items-center gap-4 md:items-end"
        >
          {links.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-3">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 text-sm text-ink hover:border-cy"
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <li>
              <a
                href={`${BASE}privacy`}
                className="text-mut underline-offset-4 hover:text-ink hover:underline"
              >
                Privacy policy
              </a>
            </li>

            {contactEmail && (
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-1.5 text-mut hover:text-ink"
                >
                  <Mail size={14} aria-hidden="true" />
                  Contact
                </a>
              </li>
            )}
          </ul>

          <p className="text-sm text-mut">
            © {new Date().getFullYear()} {gameConfig.copyrightHolder}.
            All rights reserved.
          </p>
        </nav>
      </div>
    </footer>
  )
}
