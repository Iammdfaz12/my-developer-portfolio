import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { isExternal } from '../../lib/utils'

interface SmartLinkProps {
  href?: string
  children: ReactNode
  className?: string
  /** Adds a ↗ for links that open a new tab */
  arrow?: boolean
}

export const linkClass =
  'text-accent underline-offset-4 decoration-accent/50 hover:underline focus-visible:underline'

/**
 * - empty href → renders nothing (so placeholders don't create dead links)
 * - http(s)    → new tab, rel="noreferrer"
 * - /path      → client-side router link
 * - other      → plain <a> (mailto:, tel:, #hash, files)
 */
export function SmartLink({ href, children, className = linkClass, arrow = true }: SmartLinkProps) {
  if (!href) return null

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
        {arrow && <span aria-hidden="true"> ↗</span>}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }

  if (href.startsWith('/') && !/\.[a-z0-9]+$/i.test(href)) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}
