// Everything you are likely to change lives in this one file.
// Empty strings mean "not published yet": the site shows a clear "coming soon" state instead of a link.

export const gameConfig = {
  gameTitle: 'The Room Remembers',
  tagline: 'Every attempt leaves a mark. Every mistake changes what comes next.',
  shortTagline: 'Every failure leaves a mark.',

  // Where PLAY NOW sends players. Paste the published game pages here.
  itchUrl: '', // e.g. 'https://<your-name>.itch.io/the-room-remembers'
  crazyGamesUrl: '', // e.g. 'https://www.crazygames.com/game/the-room-remembers'

  // Trailer: a file in /public or a full https:// URL to an .mp4 hosted elsewhere.
  trailerUrl: '/media/trailer.mp4',
  trailerPoster: '/media/trailer-poster.webp',

  logoPath: '/assets/logo/logo.png',
  heroImagePath: '/assets/backgrounds/hero-1920.webp',
  heroImageSmallPath: '/assets/backgrounds/hero-960.webp',

  // Final public address of this website, used for the canonical link and share previews.
  siteUrl: '',

  // Leave any of these empty to hide them.
  socialLinks: {
    youtube: '',
    instagram: '',
    discord: '',
  },
  contactEmail: '',

  credit: 'Game design and direction: Swarup Deb',
  copyrightHolder: 'Swarup Deb',
}

export const isLive = (url) => typeof url === 'string' && /^https?:\/\//.test(url)
