import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ProjectSketch } from '../../types/content'

/*
 * Stand-in project covers: a simplified wireframe of each product's main screen, drawn in the
 * site's green (currentColor) on a fine grid. Placeholder bars stand in for text, so no real
 * data or screens are shown. Brightens on card hover, and one element per sketch animates.
 */

const W = 800
const H = 200

/*
 * On wide cards the cover is 5:2. The sketches sit inside x 80–760, so that band (plus a margin)
 * is shown with some grid above and below: large, without looking like a thin strip.
 */
const WIDE_VIEW = '66 -42 708 283'

/*
 * On narrow cards (phones, small tablets) the whole drawing is too small to read, so the cover
 * turns 2:1 and frames one complete element of each sketch (never slicing through it):
 * x, y, width, height of the framed area.
 */
const FOCUS: Record<ProjectSketch, string> = {
  billing: '138 10 524 184', // the workshop dashboard window
  agency: '108 10 584 184', // the marketing page window
  booking: '204 4 436 196', // phone booking screen + web appointments
  grc: '98 10 564 184', // the compliance dashboard window
  vendor: '88 10 484 184', // the vendor table window
  risk: '104 12 558 180', // heat map + risk register
}

// ---- shared building blocks -------------------------------------------------------------

/** Text placeholder */
function Bar({ x, y, w, h = 4, o = 0.35 }: { x: number; y: number; w: number; h?: number; o?: number }) {
  return <rect x={x} y={y} width={w} height={h} fill="currentColor" fillOpacity={o} />
}

/** Browser window with title bar and three dots */
function Browser({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="rgb(8 10 11 / 0.6)" stroke="currentColor" strokeOpacity={0.6} />
      <line x1={x} y1={y + 16} x2={x + w} y2={y + 16} stroke="currentColor" strokeOpacity={0.4} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 10 + i * 8} cy={y + 8} r={2} fill="currentColor" fillOpacity={0.5} />
      ))}
      <Bar x={x + w / 2 - 50} y={y + 6} w={100} h={4} o={0.15} />
      {children}
    </g>
  )
}

/** Box with an outline */
function Box({ x, y, w, h, o = 0.45, fill = 0, rx = 2 }: { x: number; y: number; w: number; h: number; o?: number; fill?: number; rx?: number }) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={rx} fill="currentColor" fillOpacity={fill} stroke="currentColor" strokeOpacity={o} />
  )
}

/** Image placeholder: box with crossed diagonals */
function Img({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g stroke="currentColor" strokeOpacity={0.35}>
      <rect x={x} y={y} width={w} height={h} fill="none" />
      <line x1={x} y1={y} x2={x + w} y2={y + h} />
      <line x1={x + w} y1={y} x2={x} y2={y + h} />
    </g>
  )
}

function Label({ x, y, children, o = 0.7, anchor = 'start' }: { x: number; y: number; children: string; o?: number; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill="currentColor" fillOpacity={o} fontSize={8} letterSpacing={0.6} textAnchor={anchor} className="font-mono">
      {children}
    </text>
  )
}

/** Hover animation for one element per sketch (CSS; switched off for reduced motion) */
const PULSE = 'motion-safe:group-hover:animate-pulse'
const GROW = 'origin-bottom [transform-box:fill-box] transition-transform duration-500 scale-y-50 group-hover:scale-y-100'

// ---- the six sketches ------------------------------------------------------------------

/** PictaBills: workshop job cards, an invoice and a revenue chart */
function Billing() {
  const cols = [
    { x: 212, label: 'OPEN', cards: 3 },
    { x: 288, label: 'IN PROGRESS', cards: 2 },
    { x: 364, label: 'DONE', cards: 2 },
  ]
  return (
    <>
      {/* bike gear */}
      <g transform="translate(100 104)" stroke="currentColor" strokeOpacity={0.6} fill="none">
        <circle r={13} />
        <circle r={4} />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={0} y1={-13} x2={0} y2={-19} strokeWidth={3} transform={`rotate(${i * 45})`} />
        ))}
      </g>
      <Browser x={150} y={22} w={500} h={160}>
        <line x1={200} y1={38} x2={200} y2={182} stroke="currentColor" strokeOpacity={0.3} />
        {[52, 64, 76, 88, 100].map((y, i) => (
          <Bar key={y} x={160} y={y} w={30} o={i === 1 ? 0.8 : 0.3} />
        ))}
        {cols.map((c) => (
          <g key={c.label}>
            <Label x={c.x} y={52} o={0.6}>{c.label}</Label>
            {Array.from({ length: c.cards }, (_, i) => (
              <g key={i}>
                <Box x={c.x} y={60 + i * 30} w={68} h={24} />
                <Bar x={c.x + 6} y={66 + i * 30} w={40} />
                <Bar x={c.x + 6} y={74 + i * 30} w={26} o={0.2} />
              </g>
            ))}
          </g>
        ))}
        {/* invoice */}
        <Box x={448} y={46} w={190} h={126} o={0.55} />
        <Label x={458} y={60} o={0.8}>INVOICE</Label>
        {[72, 86, 100, 114].map((y, i) => (
          <g key={y}>
            <Bar x={458} y={y} w={[90, 70, 100, 60][i]} />
            <Bar x={598} y={y} w={30} o={0.5} />
          </g>
        ))}
        <line x1={458} y1={128} x2={628} y2={128} stroke="currentColor" strokeOpacity={0.4} />
        <Label x={458} y={143} o={0.8}>TOTAL</Label>
        <Bar x={582} y={137} w={46} h={7} o={0.8} />
        <Box x={458} y={152} w={60} h={14} fill={0.25} o={0.7} />
      </Browser>
      {/* revenue chart */}
      <g>
        <line x1={672} y1={172} x2={756} y2={172} stroke="currentColor" strokeOpacity={0.5} />
        {[30, 48, 40, 64, 78].map((h, i) => (
          <rect key={i} x={676 + i * 16} y={172 - h} width={10} height={h} fill="currentColor" fillOpacity={0.5} className={GROW} />
        ))}
      </g>
    </>
  )
}

/** PictaAds: agency marketing page with hero and case-study gallery */
function Agency() {
  return (
    <>
      <Browser x={120} y={22} w={560} h={160}>
        <Bar x={134} y={46} w={40} h={6} o={0.7} />
        {[520, 556, 592].map((x) => (
          <Bar key={x} x={x} y={47} w={26} />
        ))}
        <Box x={628} y={42} w={40} h={13} fill={0.25} o={0.7} />
        {/* hero */}
        <Bar x={134} y={68} w={230} h={10} o={0.75} />
        <Bar x={134} y={84} w={170} h={10} o={0.75} />
        <Bar x={134} y={102} w={200} o={0.3} />
        <Bar x={134} y={110} w={150} o={0.3} />
        <Box x={134} y={120} w={64} h={14} fill={0.35} o={0.8} />
        <Img x={420} y={62} w={248} h={72} />
        {/* case-study gallery */}
        {[0, 1, 2].map((i) => (
          <Img key={i} x={134 + i * 180} y={144} w={170} h={30} />
        ))}
      </Browser>
      {/* light/dark toggle */}
      <g transform="translate(712 40)">
        <rect width={40} height={20} rx={10} fill="none" stroke="currentColor" strokeOpacity={0.6} />
        <circle cx={10} cy={10} r={6} fill="currentColor" fillOpacity={0.7} className="transition-transform duration-500 group-hover:translate-x-5" />
      </g>
    </>
  )
}

/** The Caring Souls: booking on the phone app and the web app */
function Booking() {
  return (
    <>
      {/* phone */}
      <rect x={220} y={12} width={112} height={180} rx={14} fill="rgb(8 10 11 / 0.6)" stroke="currentColor" strokeOpacity={0.6} />
      <Bar x={262} y={20} w={28} h={4} o={0.4} />
      {/* care mark */}
      <g transform="translate(236 40)" stroke="currentColor" strokeOpacity={0.8} strokeWidth={2.5}>
        <line x1={-5} y1={0} x2={5} y2={0} />
        <line x1={0} y1={-5} x2={0} y2={5} />
      </g>
      <Bar x={248} y={38} w={50} o={0.6} />
      {/* calendar */}
      {Array.from({ length: 35 }, (_, k) => {
        const c = k % 7
        const r = Math.floor(k / 7)
        const on = k === 17
        return (
          <rect
            key={k}
            x={232 + c * 13}
            y={54 + r * 11}
            width={10}
            height={8}
            fill="currentColor"
            fillOpacity={on ? 0.9 : 0.15}
            className={on ? PULSE : undefined}
          />
        )
      })}
      {/* time slots */}
      {[0, 1, 2].map((i) => (
        <Box key={i} x={232 + i * 30} y={116} w={26} h={12} fill={i === 1 ? 0.35 : 0} o={0.6} />
      ))}
      <Bar x={232} y={136} w={70} o={0.3} />
      <Bar x={232} y={144} w={50} o={0.3} />
      <Box x={232} y={158} w={88} h={18} fill={0.35} o={0.8} />
      <Label x={276} y={170} o={1} anchor="middle">BOOK</Label>
      {/* web app */}
      <Browser x={372} y={40} w={256} h={130}>
        <Label x={384} y={72} o={0.6}>APPOINTMENTS</Label>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={392} cy={88 + i * 20} r={6} fill="none" stroke="currentColor" strokeOpacity={0.5} />
            <Bar x={404} y={84 + i * 20} w={[90, 70, 110, 80][i]} />
            <Bar x={404} y={92 + i * 20} w={50} o={0.18} />
            <Box x={566} y={83 + i * 20} w={48} h={11} fill={i === 0 ? 0.3 : 0} o={0.5} />
          </g>
        ))}
      </Browser>
    </>
  )
}

/** Sastrum: GRC dashboard with KPIs, compliance donut, controls and the AI assistant */
function Grc() {
  const r = 22
  const c = 2 * Math.PI * r
  return (
    <>
      <Browser x={110} y={22} w={540} h={160}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box x={124 + i * 100} y={46} w={88} h={34} />
            <Bar x={132 + i * 100} y={54} w={40} o={0.3} />
            <Bar x={132 + i * 100} y={64} w={28} h={8} o={0.8} />
          </g>
        ))}
        {/* controls list */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={124} y={92 + i * 17} width={9} height={9} fill="none" stroke="currentColor" strokeOpacity={0.6} />
            {i !== 3 && <path d={`M126 ${96 + i * 17} l2.5 2.5 l4 -5`} fill="none" stroke="currentColor" strokeWidth={1.5} />}
            <Bar x={142} y={94 + i * 17} w={[180, 140, 210, 160, 120][i]} />
            <Box x={470} y={91 + i * 17} w={42} h={11} fill={i === 3 ? 0.35 : 0.08} o={0.5} />
          </g>
        ))}
        {/* compliance donut */}
        <g transform="translate(586 96)">
          <circle r={r} fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth={8} />
          <circle
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={8}
            strokeDasharray={`${c * 0.78} ${c}`}
            transform="rotate(-90)"
            className="transition-[stroke-dasharray] duration-700"
          />
          <Label x={0} y={3} o={0.9} anchor="middle">78%</Label>
        </g>
        <Bar x={556} y={132} w={60} o={0.3} />
        <Bar x={556} y={140} w={44} o={0.2} />
      </Browser>
      {/* AI assistant chat */}
      <g>
        <Box x={676} y={92} w={84} h={24} rx={6} o={0.5} />
        <Bar x={684} y={102} w={60} o={0.4} />
        <Box x={664} y={124} w={76} h={24} rx={6} fill={0.2} o={0.7} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={684 + i * 10} cy={136} r={2.5} fill="currentColor" className={PULSE} style={{ animationDelay: `${i * 150}ms` }} />
        ))}
      </g>
    </>
  )
}

/** TPTrac: vendor table, search and an AI-validated document */
function Vendor() {
  return (
    <>
      <Browser x={100} y={22} w={460} h={160}>
        {/* search */}
        <Box x={114} y={44} w={260} h={16} o={0.5} />
        <circle cx={125} cy={52} r={4} fill="none" stroke="currentColor" strokeOpacity={0.7} />
        <line x1={128} y1={55} x2={131} y2={58} stroke="currentColor" strokeOpacity={0.7} />
        <Bar x={138} y={50} w={110} o={0.25} />
        <Label x={114} y={78} o={0.6}>VENDOR</Label>
        <Label x={360} y={78} o={0.6}>STATUS</Label>
        <Label x={460} y={78} o={0.6}>RISK</Label>
        <line x1={114} y1={84} x2={546} y2={84} stroke="currentColor" strokeOpacity={0.3} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={114} y={90 + i * 17} width={10} height={10} fill="currentColor" fillOpacity={0.2} />
            <Bar x={132} y={93 + i * 17} w={[150, 120, 170, 110, 140][i]} />
            <circle cx={364} cy={95 + i * 17} r={3.5} fill="currentColor" fillOpacity={[0.9, 0.9, 0.3, 0.9, 0.5][i]} className={i === 2 ? PULSE : undefined} />
            <Bar x={374} y={93 + i * 17} w={40} o={0.25} />
            <Bar x={460} y={92 + i * 17} w={[30, 50, 70, 20, 40][i]} h={6} o={0.5} />
          </g>
        ))}
      </Browser>
      {/* validated document */}
      <g>
        <path d="M600 34 h92 l20 20 v118 h-112 z" fill="rgb(8 10 11 / 0.6)" stroke="currentColor" strokeOpacity={0.6} />
        <path d="M692 34 v20 h20" fill="none" stroke="currentColor" strokeOpacity={0.6} />
        {[62, 72, 82, 92, 102].map((y, i) => (
          <Bar key={y} x={612} y={y} w={[70, 86, 60, 80, 50][i]} />
        ))}
        <circle cx={656} cy={134} r={14} fill="currentColor" fillOpacity={0.15} stroke="currentColor" className={PULSE} />
        <path d="M649 134 l5 5 l9 -10" fill="none" stroke="currentColor" strokeWidth={2} />
        <Label x={656} y={164} o={0.9} anchor="middle">VALIDATED</Label>
      </g>
    </>
  )
}

/** RiskTrac: likelihood × impact heat map, risk register and notifications */
function Risk() {
  return (
    <>
      {/* heat map */}
      <Label x={136} y={26} o={0.6}>IMPACT →</Label>
      <text x={124} y={176} fill="currentColor" fillOpacity={0.6} fontSize={8} letterSpacing={0.6} transform="rotate(-90 124 176)" className="font-mono">
        LIKELIHOOD →
      </text>
      {Array.from({ length: 25 }, (_, k) => {
        const c = k % 5
        const r = Math.floor(k / 5)
        const level = (c + (4 - r)) / 8 // top-right is highest
        const hot = c === 4 && r === 0
        return (
          <rect
            key={k}
            x={136 + c * 30}
            y={34 + r * 30}
            width={27}
            height={27}
            fill="currentColor"
            fillOpacity={0.06 + level * 0.7}
            className={hot ? PULSE : undefined}
          />
        )
      })}
      {/* register */}
      <Browser x={320} y={30} w={330} h={148}>
        <Label x={332} y={60} o={0.6}>RISK REGISTER</Label>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={332} y={70 + i * 20} width={14} height={14} fill="currentColor" fillOpacity={[0.85, 0.6, 0.6, 0.35, 0.15][i]} />
            <Bar x={354} y={72 + i * 20} w={[170, 140, 190, 120, 150][i]} />
            <Bar x={354} y={80 + i * 20} w={70} o={0.18} />
            <Box x={590} y={72 + i * 20} w={48} h={10} o={0.45} />
          </g>
        ))}
      </Browser>
      {/* notification bell */}
      <g transform="translate(704 64)" fill="none" stroke="currentColor" strokeOpacity={0.8}>
        <path d="M-12 8 h24 l-4 -6 v-8 a8 8 0 0 0 -16 0 v8 z" />
        <path d="M-3 11 a3 3 0 0 0 6 0" />
        <circle cx={10} cy={-12} r={4} fill="currentColor" stroke="none" className={PULSE} />
      </g>
      <Bar x={680} y={96} w={48} o={0.3} />
      <Bar x={680} y={104} w={36} o={0.2} />
    </>
  )
}

const SKETCHES: Record<ProjectSketch, () => ReactNode> = {
  billing: Billing,
  agency: Agency,
  booking: Booking,
  grc: Grc,
  vendor: Vendor,
  risk: Risk,
}

/** True when the cover box is closer to 2:1 than to 5:2 */
function useNarrow<T extends Element>() {
  const ref = useRef<T>(null)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      if (height > 0) setNarrow(width / height < 2.25)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, narrow] as const
}

export function ProjectCover({ sketch }: { sketch: ProjectSketch }) {
  const Sketch = SKETCHES[sketch]
  const [ref, narrow] = useNarrow<SVGSVGElement>()
  return (
    <svg
      ref={ref}
      viewBox={narrow ? FOCUS[sketch] : WIDE_VIEW}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      data-sketch={sketch}
      className="size-full bg-[radial-gradient(ellipse_at_center,#1a1f22,#080a0b_70%)]"
    >
      <defs>
        <pattern id={`grid-${sketch}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="rgb(255 255 255 / 0.05)" />
        </pattern>
      </defs>
      <rect x={-W} y={-H * 2} width={W * 3} height={H * 5} fill={`url(#grid-${sketch})`} />
      <g className="opacity-75 transition-opacity duration-300 group-hover:opacity-100">
        <Sketch />
      </g>
    </svg>
  )
}
