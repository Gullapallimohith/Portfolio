import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function useScrollReveal(options = {}) {
  const { threshold = 0.14, rootMargin = '0px 0px -48px 0px' } = options
  const ref = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [hasIntersected, setHasIntersected] = useState(
    () => typeof window === 'undefined' || typeof IntersectionObserver === 'undefined'
  )

  useEffect(() => {
    if (prefersReducedMotion || hasIntersected) {
      return undefined
    }

    const element = ref.current
    if (!element) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasIntersected(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [hasIntersected, prefersReducedMotion, rootMargin, threshold])

  return {
    ref,
    isVisible: prefersReducedMotion || hasIntersected,
  }
}
