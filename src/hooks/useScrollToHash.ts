import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Router navigation doesn't scroll by itself. On route change, scroll to the #hash
 * target if there is one, otherwise to the top.
 */
export function useScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Wait a frame so the new page's sections are in the DOM.
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
}
