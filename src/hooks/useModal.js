import { useEffect, useRef } from 'react'

// Shared modal behaviour: Esc closes, page scroll locks, focus is trapped inside
// and returns to the button that opened the modal.
export function useModal(open, onClose) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    const { overflow, paddingRight } = document.body.style
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (gap > 0) document.body.style.paddingRight = `${gap}px`

    const focusables = () =>
      ref.current
        ? [...ref.current.querySelectorAll('a[href],button:not([disabled]),video[controls],[tabindex]:not([tabindex="-1"])')]
        : []
    const t = setTimeout(() => focusables()[0]?.focus(), 30)

    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key === 'Tab') {
        const f = focusables()
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (opener && opener.focus) opener.focus()
    }
  }, [open, onClose])

  return ref
}

export function usePrefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
