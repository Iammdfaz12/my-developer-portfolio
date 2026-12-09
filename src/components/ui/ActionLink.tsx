import type { ReactNode } from 'react'
import { Corners } from './Corners'
import { ArrowUpRightIcon } from './SkillIcon'
import { SmartLink } from './SmartLink'

interface ActionLinkProps {
  href?: string
  children: ReactNode
  className?: string
}

/**
 * Small uppercase text link with an arrow, e.g. "Live preview ↗".
 * On hover the text brightens and corner marks frame it. Renders nothing for an empty href.
 */
export function ActionLink({ href, children, className = '' }: ActionLinkProps) {
  return (
    <SmartLink
      href={href}
      arrow={false}
      className={`group/link relative inline-flex h-8 items-center gap-2 px-3 text-sm/[1.4] text-muted uppercase transition-colors hover:text-fg focus-visible:text-fg ${className}`}
    >
      <Corners tone="border-muted" pop={false} className="opacity-0 group-hover/link:opacity-100 group-focus-visible/link:opacity-100" />
      {children}
      <ArrowUpRightIcon className="size-3.5" />
    </SmartLink>
  )
}
