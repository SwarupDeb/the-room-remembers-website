
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import Modal from './Modal'
import Reveal, { SectionHead } from './Reveal'
import shots from '../data/shots.json'

// Correct asset paths for GitHub Pages and localhost.
const BASE = import.meta.env.BASE_URL

const getAssetPath = (path) => {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path
  return `${BASE}${path.replace(/^\/+/, '')}`
}

function Lightbox({ index, onClose, onStep }) {
  const open = index !== null
  const s = open ? shots[index] : null
  const touch = useRef(null)

  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onStep])

  return (
    <Modal open={open} onClose={onClose} labelledBy="lightbox-caption" wide bare>
      {s && (
        <figure
          className="pt-14 sm:pt-0"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return

            const dx = e.changedTouches[0].clientX - touch.current

            if (Math.abs(dx) > 50) {
              onStep(dx < 0 ? 1 : -1)
            }

            touch.current = null
          }}
        >
          <div className="relative bg-black">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={s.src}
                src={getAssetPath(s.src)}
                alt={s.alt}
                className="mx-auto max-h-[78svh] w-full object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onStep(-1)}
              className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-bg/70 text-ink hover:bg-bg"
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={26} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onStep(1)}
              className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-bg/70 text-ink hover:bg-bg"
              aria-label="Next screenshot"
            >
              <ChevronRight size={26} aria-hidden="true" />
            </button>
          </div>

          <figcaption
            id="lightbox-caption"
            className="flex flex-wrap items-baseline justify-between gap-2 bg-bg2 px-4 py-3"
          >
            <span className="text-ink">{s.alt}</span>

            <span className="text-sm text-mut">
              {s.world} · {index + 1}/{shots.length}
            </span>
          </figcaption>
        </figure>
      )}
    </Modal>
  )
}

export default function ScreenshotGallery() {
  const [index, setIndex] = useState(null)

  const step = useCallback(
    (d) => {
      setIndex((i) => (i + d + shots.length) % shots.length)
    },
    []
  )

  const close = useCallback(() => setIndex(null), [])

  return (
    <section
      id="gallery"
      className="scroll-mt-16 px-5 py-24 sm:py-32"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-6xl">

        <SectionHead
          kicker="Screenshots"
          title={<span id="gallery-title">FROM INSIDE THE ROOMS</span>}
        >
          Captured in the game at 1080p. Select any shot to see it full size.
        </SectionHead>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

          {shots.map((s, i) => {
            const fullImage = getAssetPath(s.src)
            const smallImage = getAssetPath(s.srcSmall)

            return (
              <Reveal
                as="li"
                key={s.src}
                delay={(i % 3) * 0.05}
                className={
                  i === 0
                    ? 'sm:col-span-2 lg:row-span-2'
                    : i === shots.length - 1
                      ? 'sm:col-span-2'
                      : ''
                }
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block h-full w-full overflow-hidden border border-line bg-panel"
                  aria-label={`View full size: ${s.alt}`}
                >
                  <img
                    src={i === 0 ? fullImage : smallImage}
                    srcSet={`${smallImage} 800w, ${fullImage} 1600w`}
                    sizes={
                      i === 0
                        ? '(max-width: 640px) 92vw, 760px'
                        : '(max-width: 640px) 92vw, 380px'
                    }
                    alt={s.alt}
                    loading="lazy"
                    onError={(e) => {
                      console.error('Screenshot failed to load:', e.currentTarget.src)
                    }}
                    className={`${
                      i === shots.length - 1
                        ? 'aspect-video sm:aspect-[32/9]'
                        : 'aspect-video'
                    } h-full w-full object-cover transition-transform duration-500 group-hover:scale-105`}
                  />

                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-bg/90 to-transparent p-3 pt-10 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <span className="text-left text-sm font-bold text-ink">
                      {s.world}
                    </span>

                    <Maximize2
                      size={16}
                      className="text-ink"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </Reveal>
            )
          })}

        </ul>
      </div>

      <Lightbox
        index={index}
        onClose={close}
        onStep={step}
      />
    </section>
  )
}
