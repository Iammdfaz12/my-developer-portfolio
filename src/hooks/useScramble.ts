import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\'

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

/**
 * "Decodes" text: characters cycle through random glyphs and lock in from left to right.
 * Starts when `active` turns true, and again each time `replay` changes.
 * Spaces and punctuation stay put so the layout doesn't jump.
 */
export function useScramble(text: string, active: boolean, duration = 700, replay = 0): string {
  const reduced = useReducedMotion()
  const [output, setOutput] = useState(text)

  useEffect(() => {
    if (!active || reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const locked = Math.floor(progress * text.length)
      setOutput(
        text
          .split('')
          .map((ch, i) => (i < locked || !/[A-Za-z0-9]/.test(ch) ? ch : randomGlyph()))
          .join(''),
      )
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, active, duration, replay, reduced])

  // Before it starts (or with reduced motion) show the plain text.
  return !active || reduced ? text : output
}
