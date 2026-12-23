
const BASE = import.meta.env.BASE_URL;

export const gameConfig = {
  // Game identity
  gameTitle: 'The Room Remembers',

  tagline: 'Every attempt leaves a mark. Every mistake changes what comes next.',

  shortTagline: 'Every failure leaves a mark.',

  // Publishing platforms
  // Add your actual published game URLs here.
  itchUrl: 'https://swarupdeb.itch.io/the-room-remembers',
  crazyGamesUrl: '',

  // Trailer
  trailerUrl: `${BASE}media/trailer.mp4`,
  trailerPoster: `${BASE}media/trailer-poster.webp`,

  // Branding and hero images
  logoPath: `${BASE}assets/logo/logo.png`,

  heroImagePath: `${BASE}assets/backgrounds/hero-1920.webp`,

  heroImageSmallPath: `${BASE}assets/backgrounds/hero-960.webp`,

  // Official website
  siteUrl: 'https://swarupdeb.github.io/the-room-remembers-website/',

  // Social media
  socialLinks: {
    youtube: '',
    instagram: '',
    discord: '',
  },

  // Contact information
  contactEmail: '',

  // Credits
  credit: 'Game design and direction: Swarup Deb',

  copyrightHolder: 'Swarup Deb',
};

// Check whether a publishing URL is configured.
export const isLive = (url) =>
  typeof url === 'string' && /^https?:\/\//.test(url);
