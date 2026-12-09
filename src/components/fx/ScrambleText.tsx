import { useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { useScramble } from '../../hooks/useScramble'

interface ScrambleTextProps {
  text: string
  duration?: number
  className?: string
  /** Replay the effect when the pointer enters this element */
  replayOnHover?: boolean
  /** Replays whenever this value changes (e.g. hover on a parent) */
  replay?: number
}

/** Text that decodes from random glyphs when it scrolls into view. */
export function ScrambleText({ text, duration, className, replayOnHover, replay = 0 }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)
  const [hovers, setHovers] = useState(0)
  const shown = useScramble(text, inView, duration, replay + hovers)

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={replayOnHover ? () => setHovers((n) => n + 1) : undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
}
