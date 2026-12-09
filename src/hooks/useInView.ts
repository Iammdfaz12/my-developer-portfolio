import { useEffect, useState, type RefObject } from 'react'
import { useReady } from './useReady'
import { useReducedMotion } from './useReducedMotion'

interface Options {
  /** Stay true after the first time the element is seen (default true) */
  once?: boolean
  rootMargin?: string
  threshold?: number
}

/**
 * True once the element scrolls into view and the boot screen has gone.
 * With reduced motion, or without IntersectionObserver (tests, old browsers), it is true at once.
 */
export function useInView(
  ref: RefObject<Element | null>,
  { once = true, rootMargin = '0px 0px -10% 0px', threshold = 0.1 }: Options = {},
): boolean {
  const ready = useReady()
  const reduced = useReducedMotion()
  const unsupported = typeof IntersectionObserver === 'undefined'
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || unsupported || reduced) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          if (once) io.disconnect()
        } else if (!once) {
          setSeen(false)
        }
      },
      { rootMargin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, once, rootMargin, threshold, unsupported, reduced])

  if (unsupported || reduced) return ready
  return ready && seen
}
