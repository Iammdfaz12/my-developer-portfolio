import { useEffect, useRef } from 'react'
import { useReady } from '../../hooks/useReady'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { GRID, stepPulse, type Dir, type Pulse } from '../../lib/gridPulse'

const ACCENT = '82 179 131' // #52b383
const FPS = 30
const GLYPHS = '0123456789ABCDEF{}<>/;=+*'

function newPulse(w: number, h: number, rand = Math.random): Pulse {
  const dirs: Dir[] = ['up', 'down', 'left', 'right']
  const x = Math.floor((rand() * w) / GRID) * GRID
  const y = Math.floor((rand() * h) / GRID) * GRID
  return { x, y, dir: dirs[Math.floor(rand() * 4)], speed: 70 + rand() * 90, trail: [] }
}

interface Drop {
  col: number
  y: number
  speed: number
  chars: string[]
}

/**
 * Animated page background, drawn on one fixed canvas behind everything:
 * drifting glows, falling code, signal pulses on the grid lines and a cursor spotlight.
 * Not rendered at all for visitors who prefer reduced motion.
 */
export function BackgroundFx() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const ready = useReady()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || reduced || !ready) return

    let w = 0
    let h = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let pulses = Array.from({ length: Math.round(Math.min(10, Math.max(6, (w * h) / 220_000))) }, () => newPulse(w, h))
    const drops: Drop[] = []
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: false }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pointer.tx = e.clientX
      pointer.ty = e.clientY
      if (!pointer.on) {
        pointer.x = e.clientX
        pointer.y = e.clientY
        pointer.on = true
      }
    }
    const onLeave = () => (pointer.on = false)

    let frame = 0
    let last = performance.now()
    let acc = 0
    const t0 = last

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      acc += now - last
      last = now
      if (acc < 1000 / FPS) return
      const dt = Math.min(acc, 100) / 1000
      acc = 0
      const t = (now - t0) / 1000

      ctx.clearRect(0, 0, w, h)

      // 1. Drifting glows
      const glows = [
        { x: 0.25 + 0.2 * Math.sin(t / 23), y: 0.3 + 0.2 * Math.cos(t / 31), r: 0.45 },
        { x: 0.75 + 0.18 * Math.cos(t / 27), y: 0.65 + 0.2 * Math.sin(t / 19), r: 0.4 },
        { x: 0.5 + 0.3 * Math.sin(t / 41 + 2), y: 0.9 + 0.15 * Math.cos(t / 29), r: 0.35 },
      ]
      for (const g of glows) {
        const r = g.r * Math.max(w, h)
        const grad = ctx.createRadialGradient(g.x * w, g.y * h, 0, g.x * w, g.y * h, r)
        grad.addColorStop(0, `rgb(${ACCENT} / 0.06)`)
        grad.addColorStop(1, `rgb(${ACCENT} / 0)`)
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, w, h)
      }

      // 2. Falling code: a few columns on the grid, one glyph per cell
      const cols = Math.ceil(w / GRID)
      if (drops.length < Math.ceil(cols / 6) && Math.random() < 0.08) {
        const col = Math.floor(Math.random() * cols)
        if (!drops.some((d) => d.col === col))
          drops.push({
            col,
            y: -GRID * 4,
            speed: 18 + Math.random() * 22,
            chars: Array.from({ length: 6 + Math.floor(Math.random() * 6) }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
          })
      }
      ctx.font = '500 13px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.y += d.speed * dt
        if (Math.random() < 0.03) d.chars[Math.floor(Math.random() * d.chars.length)] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        const cx = d.col * GRID + GRID / 2
        d.chars.forEach((c, k) => {
          const cy = d.y - k * 22
          if (cy < -20 || cy > h + 20) return
          const a = k === 0 ? 0.32 : 0.16 * (1 - k / d.chars.length)
          ctx.fillStyle = `rgb(${ACCENT} / ${a})`
          ctx.fillText(c, cx, cy)
        })
        if (d.y - d.chars.length * 22 > h) drops.splice(i, 1)
      }

      // 3. Signal pulses along the grid lines
      ctx.lineCap = 'round'
      pulses = pulses.map((p) => {
        const next = stepPulse(p, p.speed * dt)
        const trail = [...p.trail, { x: p.x, y: p.y }, { x: next.x, y: next.y }].slice(-14)
        const out = { ...next, trail }
        if (out.x < -GRID || out.x > w + GRID || out.y < -GRID || out.y > h + GRID) return newPulse(w, h)
        return out
      })
      for (const p of pulses) {
        for (let k = 1; k < p.trail.length; k++) {
          const a = (k / p.trail.length) * 0.5
          ctx.strokeStyle = `rgb(${ACCENT} / ${a})`
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.moveTo(p.trail[k - 1].x + 0.5, p.trail[k - 1].y + 0.5)
          ctx.lineTo(p.trail[k].x + 0.5, p.trail[k].y + 0.5)
          ctx.stroke()
        }
        ctx.fillStyle = `rgb(${ACCENT} / 0.9)`
        ctx.shadowColor = `rgb(${ACCENT})`
        ctx.shadowBlur = 8
        ctx.fillRect(p.x - 1, p.y - 1, 3, 3)
        ctx.shadowBlur = 0
      }

      // 4. Cursor spotlight: grid lines near the pointer turn green
      if (pointer.on) {
        pointer.x += (pointer.tx - pointer.x) * 0.25
        pointer.y += (pointer.ty - pointer.y) * 0.25
        const R = 220
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, R)
        grad.addColorStop(0, `rgb(${ACCENT} / 0.35)`)
        grad.addColorStop(1, `rgb(${ACCENT} / 0)`)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1
        ctx.beginPath()
        const x0 = Math.floor((pointer.x - R) / GRID) * GRID
        const y0 = Math.floor((pointer.y - R) / GRID) * GRID
        for (let x = x0; x <= pointer.x + R; x += GRID) {
          ctx.moveTo(x + 0.5, pointer.y - R)
          ctx.lineTo(x + 0.5, pointer.y + R)
        }
        for (let y = y0; y <= pointer.y + R; y += GRID) {
          ctx.moveTo(pointer.x - R, y + 0.5)
          ctx.lineTo(pointer.x + R, y + 0.5)
        }
        ctx.stroke()
      }
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(frame) : start())

    start()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced, ready])

  if (reduced) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full" />
}
