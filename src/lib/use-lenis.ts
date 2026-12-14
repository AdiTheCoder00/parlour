import { useEffect } from 'react'
import Lenis from 'lenis'

/** Smooths wheel and anchor scrolling while leaving reduced-motion users native scrolling. */
export function useLenis() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
    })

    const stopForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) lenis.destroy()
    }
    motionPreference.addEventListener('change', stopForReducedMotion)

    return () => {
      motionPreference.removeEventListener('change', stopForReducedMotion)
      lenis.destroy()
    }
  }, [])
}
