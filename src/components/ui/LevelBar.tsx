import { useRef } from 'react'
import { useInView } from '../../hooks/useInView'

interface LevelBarProps {
  /** 0–max */
  value: number
  max?: number
  /** Number of drawn segments; the value is scaled to fit */
  segments?: number
  label: string
}

/** Segmented meter (■■■■■■■□□□). Segments light up one after another when it comes into view. */
export function LevelBar({ value, max = 10, segments = 19, label }: LevelBarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const clamped = Math.max(0, Math.min(max, value))
  const lit = Math.round((clamped / max) * segments)

  return (
    <div
      ref={ref}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      className="flex gap-1"
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          style={{ transitionDelay: inView ? `${250 + i * 35}ms` : '0ms' }}
          className={`h-[9px] flex-1 transition-colors duration-200 ${inView && i < lit ? 'bg-accent' : 'bg-fg/15'}`}
        />
      ))}
    </div>
  )
}
