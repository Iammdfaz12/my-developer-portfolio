import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const LINES = [
  'Initialising profile...',
  'Loading experience data...',
  'Indexing project archive...',
  'Connecting developer node...',
]
const LINE_MS = 240
const GRANTED_MS = 500
const FADE_MS = 450

type Phase = 'lines' | 'granted' | 'leaving'

/** Full-screen intro: log lines, progress bar, "ACCESS GRANTED", fade out. Any key or click skips it. */
export function BootScreen({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0)
  const [phase, setPhase] = useState<Phase>('lines')

  useEffect(() => {
    let t: number
    if (phase === 'lines') {
      t = window.setTimeout(
        () => (shown < LINES.length ? setShown(shown + 1) : setPhase('granted')),
        LINE_MS,
      )
    } else if (phase === 'granted') {
      t = window.setTimeout(() => setPhase('leaving'), GRANTED_MS)
    } else {
      t = window.setTimeout(onDone, FADE_MS)
    }
    return () => clearTimeout(t)
  }, [shown, phase, onDone])

  useEffect(() => {
    window.addEventListener('keydown', onDone)
    return () => window.removeEventListener('keydown', onDone)
  }, [onDone])

  const progress = phase === 'lines' ? shown / LINES.length : 1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading"
      onClick={onDone}
      style={{ transitionDuration: `${FADE_MS}ms` }}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center bg-bg px-6 transition-opacity sm:px-[12vw] ${
        phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md space-y-2 text-xs sm:text-sm" aria-live="polite">
        <p className="mb-4 text-accent">&lt;/&gt; DEV_OS</p>
        <p>
          DEV_OS v1.0 · <span className="text-muted">{profile.name}</span>
        </p>
        {LINES.slice(0, shown).map((line) => (
          <p key={line} className="text-muted">
            {line}
          </p>
        ))}
        {phase !== 'lines' && <p className="font-semibold text-accent">ACCESS GRANTED_</p>}

        <div className="mt-4 h-2 w-full bg-line">
          <div
            className="h-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="pt-6 text-[11px] text-muted/80">Press any key to skip</p>
      </div>
    </div>
  )
}
