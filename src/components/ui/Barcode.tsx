/** Bar positions generated from a string, so a given name always gets the same barcode. */
function barsFor(value: string): { x: number; w: number }[] {
  let seed = [...value].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
  const next = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32
  const bars: { x: number; w: number }[] = []
  let x = 0
  while (x < 120) {
    const w = 1 + Math.floor(next() * 3)
    bars.push({ x, w })
    x += w + 1 + Math.floor(next() * 2)
  }
  return bars
}

/** Decorative barcode. */
export function Barcode({ value, className = '' }: { value: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden="true" className={`fill-current ${className}`}>
      {barsFor(value).map((b) => (
        <rect key={b.x} x={b.x} y={0} width={b.w} height={16} />
      ))}
    </svg>
  )
}
