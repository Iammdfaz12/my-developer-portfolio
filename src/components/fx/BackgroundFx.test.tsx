import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GRID, stepPulse, type Pulse } from '../../lib/gridPulse'
import { BackgroundFx } from './BackgroundFx'

const pulse = (x: number, y: number, dir: Pulse['dir']): Pulse => ({ x, y, dir, speed: 100, trail: [] })
const onGrid = (p: Pulse) => p.x % GRID === 0 || p.y % GRID === 0

describe('stepPulse', () => {
  it('moves straight along a grid line between junctions', () => {
    const p = stepPulse(pulse(0, 96, 'right'), 20, () => 0)
    expect(p).toMatchObject({ x: 20, y: 96, dir: 'right' })
  })

  it('only turns at a junction, and turns 90°', () => {
    // never turn
    expect(stepPulse(pulse(0, 0, 'down'), GRID * 3, () => 0.99).dir).toBe('down')
    // always turn: lands on the junction, then heads left or right
    const turned = stepPulse(pulse(0, 0, 'down'), GRID, () => 0)
    expect(turned).toMatchObject({ x: 0, y: GRID, dir: 'left' })
  })

  it('stays on grid lines over many random steps', () => {
    let p = pulse(GRID * 5, GRID * 5, 'up')
    for (let i = 0; i < 500; i++) {
      p = stepPulse(p, 3 + Math.random() * 40)
      expect(onGrid(p)).toBe(true)
    }
  })
})

describe('BackgroundFx', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renders nothing when the visitor prefers reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }))
    const { container } = render(<BackgroundFx />)
    expect(container.querySelector('canvas')).toBeNull()
  })
})
