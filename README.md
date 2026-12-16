# The Room Remembers — Official Website

The official site for **The Room Remembers**, a time-loop puzzle game.
Built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

Game design and direction: Swarup Deb.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Change links, trailer and text

Almost everything lives in **`src/config/gameConfig.js`**:

| Setting | What it does |
| --- | --- |
| `itchUrl`, `crazyGamesUrl` | Where PLAY NOW sends players. Leave `''` to show "Link coming soon". |
| `trailerUrl`, `trailerPoster` | The trailer video and its still. A file in `public/` or a full `https://` URL. |
| `logoPath`, `heroImagePath`, `heroImageSmallPath` | Logo and hero background. |
| `siteUrl` | The final address of the site (e.g. `https://the-room-remembers.pages.dev`). Used for the canonical link and share previews. |
| `socialLinks.youtube / instagram / discord` | Footer links. Empty ones are hidden. |
| `contactEmail` | Shows a Contact link in the footer and privacy policy. |
| `copyrightHolder`, `credit` | Footer text. |

Section text, mechanics and features: `src/data/content.js`.
Screenshots and their captions: `src/data/shots.json` (images in `public/assets/screenshots/`, an `-800` and `-1600` size of each).

### Replacing the trailer

Put the new file at `public/media/trailer.mp4` (and a still at `public/media/trailer-poster.webp`), or point `trailerUrl` at a hosted `.mp4`.
Cloudflare Pages rejects any single file over **25 MiB**, so compress first, for example:

```bash
ffmpeg -i trailer-master.mp4 -c:v libx264 -crf 29 -preset slow -c:a aac -b:a 128k -movflags +faststart public/media/trailer.mp4
```

## Publish on Cloudflare Pages (free)

1. Create a new GitHub repository (e.g. `the-room-remembers-website`) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Official website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/the-room-remembers-website.git
   git push -u origin main
   ```
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, and pick the repository.
3. Build settings:
   - Framework preset: **Vite** (or React (Vite))
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. The site appears at `https://<project-name>.pages.dev`.
5. Put that address into `siteUrl` in `gameConfig.js`, commit and push. Every push to `main` redeploys automatically.

`public/_headers` sets caching and security headers. The privacy policy lives at `/privacy`; Cloudflare Pages serves the app for that path because the project has no `404.html`.

## Updating the site later

Edit, then:

```bash
npm run build      # check it builds
git add . && git commit -m "Update links" && git push
```

## Assets still needed

- itch.io and CrazyGames game page URLs
- Official itch.io / CrazyGames logos from their press kits, if you want logos on the platform cards (only names are shown now)
- YouTube, Instagram and Discord links, and a contact email (all optional)
- The final site address for `siteUrl`

## Fonts and licences

Pixelify Sans and Atkinson Hyperlegible are self-hosted under the SIL Open Font License; see `public/assets/fonts/LICENSES.txt`.
All screenshots, clips and the trailer are captured from the game itself.
