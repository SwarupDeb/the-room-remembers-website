import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useModal } from '../hooks/useModal'

// Accessible modal shell used by the trailer, platform picker and screenshot viewer.
export default function Modal({ open, onClose, labelledBy, children, wide = false, bare = false }) {
  const ref = useModal(open, onClose)
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-bg/85 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={`relative z-10 max-h-[calc(100svh-24px)] w-full overflow-y-auto ${wide ? 'max-w-6xl' : 'max-w-3xl'} ${
              bare ? '' : 'border border-line bg-bg2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]'
            }`}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-2 top-2 z-20 grid h-11 w-11 place-items-center rounded-full bg-bg/70 text-ink transition-colors hover:bg-mg/80"
              aria-label="Close"
            >
              <X size={22} aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
