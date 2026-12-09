import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

/** Distance below the viewport top (px) that counts as "reached", clearing the sticky nav. */
const OFFSET = 120

/**
 * Scroll-spy for the home page: the last section whose top has scrolled past the nav.
 * At the very top it is the first section; at the very bottom, the last one
 * (short final sections never reach the top otherwise).
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const { pathname } = useLocation()
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (pathname !== '/') return
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      let current: string | null = ids[0] ?? null
      if (window.scrollY > 10) {
        for (const id of ids) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= OFFSET) current = id
        }
      }
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) current = ids[ids.length - 1]
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname, ids])

  return pathname === '/' ? active : null
}
