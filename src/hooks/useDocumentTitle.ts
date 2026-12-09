import { useEffect } from 'react'
import { profile } from '../data/profile'

/** Sets <title> as "<page> · <name>", or just the site title when page is empty. */
export function useDocumentTitle(page?: string) {
  useEffect(() => {
    const site = `${profile.name} · ${profile.role}`
    document.title = page ? `${page} · ${profile.name}` : site
  }, [page])
}
