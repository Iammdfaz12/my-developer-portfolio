const POSITIONS = [
  'top-0 left-0 border-t border-l origin-top-left',
  'top-0 right-0 border-t border-r origin-top-right',
  'bottom-0 left-0 border-b border-l origin-bottom-left',
  'bottom-0 right-0 border-b border-r origin-bottom-right',
]

interface CornersProps {
  /** Border colour class, e.g. border-fg (panels) or border-accent/50 (photo frame) */
  tone?: string
  /** Extra classes on every mark, e.g. opacity-0 group-hover:opacity-100 */
  className?: string
  /** Panels pop their marks in on entrance; hover marks just fade */
  pop?: boolean
}

/**
 * Four 12px corner marks sitting on a box's corners, over its border.
 * The parent must be `relative`. Panels pop them in on entrance (see the reveal utility).
 */
export function Corners({ tone = 'border-fg', className = '', pop = true }: CornersProps) {
  const motion = pop ? 'transition-transform delay-200 duration-500' : 'transition-opacity duration-200'
  return (
    <>
      {POSITIONS.map((p) => (
        <span
          key={p}
          data-corner
          aria-hidden="true"
          className={`pointer-events-none absolute size-3 ${motion} ${tone} ${p} ${className}`}
        />
      ))}
    </>
  )
}
