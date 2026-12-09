import type { ReactNode } from 'react'
import type { SectionId } from '../../data/profile'
import { sectionLabel, sectionTagline } from '../../lib/utils'
import { Panel } from './Panel'

interface SectionProps {
  id: SectionId
  children: ReactNode
  className?: string
}

/** A home-page section: one framed panel, "[ TITLE / 00N ]" top left, tagline top right. */
export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <Panel
      as="section"
      id={id}
      aria-labelledby={`${id}-title`}
      label={sectionLabel(id)}
      labelAs="h2"
      labelId={`${id}-title`}
      meta={sectionTagline(id)}
      className={className}
    >
      {children}
    </Panel>
  )
}
