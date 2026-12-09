import { useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { Corners } from './Corners'

interface PanelProps {
  label?: string
  /** Renders the label as a heading (h2/h3) with this id, for aria-labelledby */
  labelAs?: 'span' | 'h2' | 'h3'
  labelId?: string
  /** Text on the right of the header row */
  meta?: ReactNode
  id?: string
  as?: 'div' | 'li' | 'article' | 'section' | 'form'
  className?: string
  /** Corner marks: white on outer panels, faint on inner boxes, none on cards */
  corners?: 'strong' | 'faint' | false
  /** Entrance delay in ms, for staggering items in a grid */
  delay?: number
  'aria-labelledby'?: string
  'aria-label'?: string
  /** For as="form" */
  onSubmit?: HTMLAttributes<HTMLElement>['onSubmit']
  children: ReactNode
}

/**
 * Bordered box with an optional "[ LABEL ]   meta" header. Children are stacked 16px apart.
 * Fades up (and pops its corner marks in) when it scrolls into view.
 */
export function Panel({
  label,
  labelAs: Label = 'span',
  labelId,
  meta,
  id,
  as: Tag = 'div',
  className = '',
  corners = 'strong',
  delay = 0,
  children,
  ...rest
}: PanelProps) {
  const ref = useRef<HTMLElement>(null)
  const shown = useInView(ref)

  return (
    <Tag
      // Tag is a union of element types; the ref fits all of them.
      ref={ref as never}
      id={id}
      data-shown={shown}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
      className={`frame reveal flex flex-col gap-4 p-4 ${className}`}
      {...rest}
    >
      {corners && <Corners tone={corners === 'strong' ? 'border-fg' : 'border-line'} />}
      {(label || meta) && (
        <div className="label flex items-start justify-between gap-4">
          {label && (
            <Label id={labelId} className="font-medium text-accent">
              [ {label} ]
            </Label>
          )}
          {meta && <span className="hidden text-right sm:block">{meta}</span>}
        </div>
      )}
      {children}
    </Tag>
  )
}
