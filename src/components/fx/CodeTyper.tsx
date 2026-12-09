import { useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const KEYWORDS = /^(import|from|const|export|default|function|return)$/

/** Light syntax colouring: keywords and JSX tag names in the accent colour, everything else white. */
function highlight(line: string) {
  const parts = line.split(/(\b(?:import|from|const|export|default|function|return)\b|(?<=<\/?)[A-Za-z]+)/g)
  return parts.map((p, i) => {
    if (!p) return null
    if (KEYWORDS.test(p)) return <span key={i} className="text-accent">{p}</span>
    if (/^[A-Z]/.test(p) && /<\/?$/.test(parts[i - 1] ?? '')) return <span key={i} className="text-accent">{p}</span>
    return <span key={i}>{p}</span>
  })
}

interface CodeTyperProps {
  code: string
  /** Characters per second */
  speed?: number
  filename?: string
}

/** Code editor panel that types out `code` once it scrolls into view. */
export function CodeTyper({ code, speed = 70, filename = 'profile.ts' }: CodeTyperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduced = useReducedMotion()
  const [typed, setCount] = useState(0)
  const count = reduced ? code.length : typed

  useEffect(() => {
    if (!inView || reduced) return
    const id = setInterval(() => {
      setCount((n) => {
        if (n >= code.length) {
          clearInterval(id)
          return n
        }
        return n + 1
      })
    }, 1000 / speed)
    return () => clearInterval(id)
  }, [inView, reduced, code, speed])

  const typedLines = code.slice(0, count).split('\n')
  const allLines = code.split('\n')
  const done = count >= code.length

  return (
    <div ref={ref} className="overflow-hidden" data-done={done}>
      <pre className="overflow-x-auto p-4 text-sm/[25px] text-fg" aria-label={`Code: ${filename}`}>
        <span className="sr-only">{code}</span>
        <code aria-hidden="true" className="grid">
          {allLines.map((full, i) => {
            const typed = typedLines[i]
            const isCurrent = i === typedLines.length - 1
            return (
              <span key={i} className="flex min-h-[25px]">
                <span className="w-6 shrink-0 text-right text-accent/70 select-none">{i + 1}</span>
                <span className="pl-4 whitespace-pre">
                  {typed !== undefined && highlight(typed)}
                  {isCurrent && (
                    <span className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-accent/80" />
                  )}
                  {/* reserves the line's width so the panel doesn't resize */}
                  <span className="invisible">{full.slice(typed?.length ?? 0)}</span>
                </span>
              </span>
            )
          })}
        </code>
      </pre>
    </div>
  )
}
