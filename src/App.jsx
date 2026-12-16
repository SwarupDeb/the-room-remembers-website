import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrailerSection from './components/TrailerSection'
import TrailerModal from './components/TrailerModal'
import PlatformSelectionModal from './components/PlatformSelectionModal'
import AboutGame from './components/AboutGame'
import GameplayMechanics from './components/GameplayMechanics'
import ScreenshotGallery from './components/ScreenshotGallery'
import Features from './components/Features'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import { gameConfig, isLive } from './config/gameConfig'

function useSiteMeta() {
  useEffect(() => {
    if (!isLive(gameConfig.siteUrl)) return
    const base = gameConfig.siteUrl.replace(/\/$/, '')
    const set = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val)
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = base + window.location.pathname
    set('meta[property="og:image"]', 'content', `${base}/assets/og-image.jpg`)
    set('meta[name="twitter:image"]', 'content', `${base}/assets/og-image.jpg`)
  }, [])
}

export default function App() {
  const [trailer, setTrailer] = useState(false)
  const [platform, setPlatform] = useState(false)
  const openTrailer = useCallback(() => setTrailer(true), [])
  const closeTrailer = useCallback(() => setTrailer(false), [])
  const openPlatform = useCallback(() => setPlatform(true), [])
  const closePlatform = useCallback(() => setPlatform(false), [])
  useSiteMeta()

  if (window.location.pathname.replace(/\/$/, '') === '/privacy') {
    document.title = `Privacy policy — ${gameConfig.gameTitle}`
    return (
      <>
        <PrivacyPolicy />
        <Footer />
      </>
    )
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-gd focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Navbar onPlay={openPlatform} />
      <main id="main">
        <Hero onPlay={openPlatform} onTrailer={openTrailer} />
        <TrailerSection onTrailer={openTrailer} />
        <AboutGame />
        <GameplayMechanics />
        <ScreenshotGallery />
        <Features onPlay={openPlatform} />
      </main>
      <Footer />
      <TrailerModal open={trailer} onClose={closeTrailer} />
      <PlatformSelectionModal open={platform} onClose={closePlatform} />
    </>
  )
}
