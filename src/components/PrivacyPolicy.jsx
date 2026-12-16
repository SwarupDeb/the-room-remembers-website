import { ArrowLeft } from 'lucide-react'
import { gameConfig } from '../config/gameConfig'

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 text-lg leading-relaxed text-ink/90">
      <a href="/" className="pixel inline-flex items-center gap-2 text-cy hover:underline">
        <ArrowLeft size={18} aria-hidden="true" /> Back to the game site
      </a>
      <h1 className="pixel echo-text mt-8 text-4xl font-bold text-ink sm:text-5xl">Privacy policy</h1>
      <p className="mt-2 text-sm text-mut">Applies to this website only.</p>

      <h2 className="mt-10 text-2xl font-bold text-gd">What this website collects</h2>
      <p className="mt-3">
        Nothing. This site has no accounts, no forms, no analytics, no advertising and no tracking cookies. Fonts, images and
        videos are served from this site itself, so loading a page does not contact any other company.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-gd">Hosting</h2>
      <p className="mt-3">
        The site is hosted on Cloudflare Pages. Like any web host, Cloudflare processes basic request data (such as IP
        address and browser type) to deliver pages and protect against abuse. See Cloudflare's own privacy policy for
        details.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-gd">Links to game platforms</h2>
      <p className="mt-3">
        PLAY NOW opens the game on itch.io or CrazyGames. Those sites have their own privacy policies, which apply once you
        leave this site.
      </p>

      {gameConfig.contactEmail && (
        <>
          <h2 className="mt-10 text-2xl font-bold text-gd">Contact</h2>
          <p className="mt-3">
            Questions: <a className="text-cy underline" href={`mailto:${gameConfig.contactEmail}`}>{gameConfig.contactEmail}</a>
          </p>
        </>
      )}
    </main>
  )
}
