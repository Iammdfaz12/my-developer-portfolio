import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const FINE = '(pointer: fine)'
/** Elements the cursor reacts to */
const INTERACTIVE = 'a, button, [role="button"], summary, label, select'
/** Text fields keep the normal I-beam, so typing stays clear */
const TEXT_FIELD =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]'

function subscribe(onChange: () => void) {
  const mql = window.matchMedia?.(FINE)
  mql?.addEventListener('change', onChange)
  return () => mql?.removeEventListener('change', onChange)
}

/** True for a mouse or trackpad; false on touch screens. */
function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia?.(FINE).matches ?? false,
    () => false,
  )
}

/**
 * Bracket-target cursor in the site's green: a small square dot at the pointer, with four corner
 * brackets that follow it and jump out to frame links and buttons on hover.
 * Mouse and trackpad only; text fields keep the system I-beam.
 * Drawn in a fixed layer that never takes clicks, moved every frame with transforms.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [overText, setOverText] = useState(false)

  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const hoverEl = useRef<Element | null>(null)
  const overTextRef = useRef(false)

  useEffect(() => {
    if (!fine) return
    const html = document.documentElement
    html.classList.add('custom-cursor')

    const pos = { x: -100, y: -100 }
    const trail = { x: -100, y: -100, w: 28, h: 28 }
    let seen = false
    let shown = false
    let frame = 0
    let last = performance.now()

    const placeDot = () => {
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pos.x = e.clientX
      pos.y = e.clientY
      // move the dot right away instead of waiting for the next frame, so it keeps up with the mouse
      placeDot()
      if (!seen) {
        seen = true
        trail.x = pos.x
        trail.y = pos.y
      }
      if (!shown) {
        shown = true
        setVisible(true)
      }
    }
    const onOver = (e: Event) => {
      const t = e.target instanceof Element ? e.target : null
      const el = t?.closest(INTERACTIVE) ?? null
      if (el === hoverEl.current && !t?.closest(TEXT_FIELD) === !overTextRef.current) return
      hoverEl.current = el
      overTextRef.current = !!t?.closest(TEXT_FIELD)
      setHover(!!el)
      setOverText(overTextRef.current)
    }
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        // left the window
        shown = false
        setVisible(false)
      }
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      // Brackets close about half the gap every 16 ms, whatever the screen's refresh rate
      const dt = Math.min(now - last, 64)
      last = now
      const ease = reduced ? 1 : 1 - Math.pow(0.5, dt / 16)
      placeDot()

      const el = hoverEl.current
      if (el) {
        // frame the hovered element
        const r = el.getBoundingClientRect()
        const pad = 4
        const tx = r.left - pad + (r.width + pad * 2) / 2
        const ty = r.top - pad + (r.height + pad * 2) / 2
        trail.x += (tx - trail.x) * ease
        trail.y += (ty - trail.y) * ease
        trail.w += (r.width + pad * 2 - trail.w) * ease
        trail.h += (r.height + pad * 2 - trail.h) * ease
      } else {
        const size = 28
        trail.x += (pos.x - trail.x) * ease
        trail.y += (pos.y - trail.y) * ease
        trail.w += (size - trail.w) * ease
        trail.h += (size - trail.h) * ease
      }
      const t = trailRef.current
      if (t) {
        t.style.transform = `translate3d(${trail.x - trail.w / 2}px, ${trail.y - trail.h / 2}px, 0)`
        // only touch the size when it actually changes (it rarely does)
        const w = `${Math.round(trail.w * 10) / 10}px`
        const h = `${Math.round(trail.h * 10) / 10}px`
        if (t.style.width !== w) t.style.width = w
        if (t.style.height !== h) t.style.height = h
      }
    }
    frame = requestAnimationFrame(loop)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('mouseout', onOut)
    return () => {
      cancelAnimationFrame(frame)
      html.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [fine, reduced])

  if (!fine) return null

  const shown = visible && !overText
  return (
    <div
      aria-hidden="true"
      data-cursor
      data-hover={hover}
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-150 ${shown ? 'opacity-100' : 'opacity-0'}`}
    >
      <div ref={trailRef} className="absolute top-0 left-0 will-change-transform">
        <span className="absolute top-0 left-0 size-2 border-t-2 border-l-2 border-accent" />
        <span className="absolute top-0 right-0 size-2 border-t-2 border-r-2 border-accent" />
        <span className="absolute bottom-0 left-0 size-2 border-b-2 border-l-2 border-accent" />
        <span className="absolute right-0 bottom-0 size-2 border-r-2 border-b-2 border-accent" />
      </div>
      <div ref={dotRef} className="absolute top-0 left-0 will-change-transform">
        <span className="absolute -top-[3px] -left-[3px] size-1.5 bg-accent shadow-[0_0_6px_var(--color-accent)]" />
      </div>
    </div>
  )
}
