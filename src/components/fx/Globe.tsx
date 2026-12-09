import { useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type LonLat = [number, number]

interface GlobeData {
  /** Points along every coastline */
  coast: LonLat[]
  /** Evenly spaced points inside land */
  land: LonLat[]
}

const DEG = Math.PI / 180

/** Points along a ring, no more than `step` degrees apart. */
function densify(ring: LonLat[], step: number): LonLat[] {
  const out: LonLat[] = []
  for (let i = 0; i < ring.length - 1; i++) {
    const [x0, y0] = ring[i]
    const [x1, y1] = ring[i + 1]
    // outlines that cross the 180° meridian jump from +180 to -180: don't join across the globe
    if (Math.abs(x1 - x0) > 180) continue
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step))
    for (let k = 0; k < n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n])
  }
  return out
}

/** Ray-casting point-in-polygon on lon/lat. Good enough for a decorative dot fill. */
function inside([x, y]: LonLat, ring: LonLat[]): boolean {
  let hit = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

/** Loads the bundled Natural Earth land outlines (public domain, via the world-atlas package) on demand. */
async function loadGlobe(): Promise<GlobeData> {
  const [{ feature }, topo] = await Promise.all([
    import('topojson-client'),
    import('world-atlas/land-110m.json'),
  ])
  const topology = topo.default as unknown as Parameters<typeof feature>[0]
  const land = feature(topology, topology.objects.land) as unknown as GeoJSON.FeatureCollection<GeoJSON.MultiPolygon>

  const rings = land.features.flatMap((f) => f.geometry.coordinates.map((poly) => poly[0] as LonLat[]))
  const boxes = rings.map((r) => {
    const xs = r.map((p) => p[0])
    const ys = r.map((p) => p[1])
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  })

  // Antarctica's coast, seen edge-on, reads as a heavy ring at this size: the dot fill shows it instead
  const coast = rings.flatMap((r) => densify(r, 1.2)).filter(([, lat]) => lat > -60)
  const fill: LonLat[] = []
  for (let lat = -84; lat <= 84; lat += 2.4) {
    const step = 2.4 / Math.max(0.2, Math.cos(lat * DEG))
    for (let lon = -180; lon < 180; lon += step) {
      const p: LonLat = [lon, lat]
      if (rings.some((r, i) => lon >= boxes[i][0] && lon <= boxes[i][2] && lat >= boxes[i][1] && lat <= boxes[i][3] && inside(p, r)))
        fill.push(p)
    }
  }
  return { coast, land: fill }
}

/** Latitude and longitude lines every 20°, as point lists. */
function graticule(): LonLat[][] {
  const lines: LonLat[][] = []
  for (let lat = -60; lat <= 60; lat += 20) lines.push(Array.from({ length: 181 }, (_, i) => [-180 + i * 2, lat]))
  for (let lon = -180; lon < 180; lon += 20) lines.push(Array.from({ length: 81 }, (_, i) => [lon, -80 + i * 2]))
  return lines
}

interface GlobeProps {
  className?: string
  /** Radians per second */
  speed?: number
  /** Tilt towards the viewer, in degrees */
  tilt?: number
}

/**
 * Rotating wireframe Earth: dotted land and coastlines over a faint latitude/longitude grid.
 * Decorative. The map data loads when the globe first comes into view; it pauses off-screen.
 */
export function Globe({ className = '', speed = 0.18, tilt = 22 }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const seen = useInView(canvasRef, { rootMargin: '200px' })
  const visible = useInView(canvasRef, { once: false, rootMargin: '0px' })
  const reduced = useReducedMotion()
  const [data, setData] = useState<GlobeData | null>(null)

  useEffect(() => {
    if (!seen || data) return
    let cancelled = false
    loadGlobe()
      .then((d) => !cancelled && setData(d))
      .catch(() => {
        /* the grid still draws without the map */
      })
    return () => {
      cancelled = true
    }
  }, [seen, data])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !seen) return

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#52b383'
    const grid = graticule()
    const sinT = Math.sin(tilt * DEG)
    const cosT = Math.cos(tilt * DEG)
    let spin = -0.3
    let last = performance.now()
    let frame = 0

    const draw = (now: number) => {
      if (!reduced) spin += ((now - last) / 1000) * speed
      last = now

      const dpr = window.devicePixelRatio || 1
      const { width, height } = canvas.getBoundingClientRect()
      if (canvas.width !== Math.round(width * dpr)) canvas.width = Math.round(width * dpr)
      if (canvas.height !== Math.round(height * dpr)) canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const r = Math.min(width, height) / 2 - 1
      const cx = width / 2
      const cy = height / 2

      /** Orthographic projection; null when the point faces away. */
      const project = ([lon, lat]: LonLat): [number, number] | null => {
        const l = lon * DEG + spin
        const p = lat * DEG
        const x = Math.cos(p) * Math.sin(l)
        const y = Math.sin(p)
        const z = Math.cos(p) * Math.cos(l)
        const y2 = y * cosT - z * sinT
        const z2 = y * sinT + z * cosT
        return z2 < 0 ? null : [cx + x * r, cy - y2 * r]
      }

      // rim
      ctx.strokeStyle = accent
      ctx.globalAlpha = 0.3
      ctx.lineWidth = 0.6
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.stroke()

      // grid
      ctx.globalAlpha = 0.28
      ctx.lineWidth = 0.4
      for (const line of grid) {
        ctx.beginPath()
        let pen = false
        for (const pt of line) {
          const q = project(pt)
          if (!q) {
            pen = false
            continue
          }
          if (pen) ctx.lineTo(q[0], q[1])
          else ctx.moveTo(q[0], q[1])
          pen = true
        }
        ctx.stroke()
      }

      if (data) {
        ctx.fillStyle = accent
        ctx.globalAlpha = 0.3
        for (const pt of data.land) {
          const q = project(pt)
          if (q) ctx.fillRect(q[0], q[1], 0.7, 0.7)
        }
        ctx.globalAlpha = 0.6
        for (const pt of data.coast) {
          const q = project(pt)
          if (q) ctx.fillRect(q[0] - 0.3, q[1] - 0.3, 0.7, 0.7)
        }
      }
      ctx.globalAlpha = 1

      if (!reduced && visible) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [seen, visible, reduced, data, speed, tilt])

  return <canvas ref={canvasRef} aria-hidden="true" className={`block ${className}`} />
}
