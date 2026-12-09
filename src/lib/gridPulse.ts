/** Signal pulses that travel along the page's blueprint grid (see BackgroundFx). */

/** Same spacing as the CSS blueprint grid on <body> (src/index.css). */
export const GRID = 48
export type Dir = 'up' | 'down' | 'left' | 'right'

export interface Pulse {
  x: number
  y: number
  dir: Dir
  speed: number
  /** Recent points along the path, newest last, for the fading tail */
  trail: { x: number; y: number }[]
}

const STEP: Record<Dir, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
const TURNS: Record<Dir, [Dir, Dir]> = { up: ['left', 'right'], down: ['left', 'right'], left: ['up', 'down'], right: ['up', 'down'] }

/**
 * Moves a pulse `dist` px along the grid. It only ever travels on grid lines,
 * and only changes direction (90°) when it crosses a junction, with chance `turnChance`.
 */
export function stepPulse(p: Pulse, dist: number, rand: () => number = Math.random, turnChance = 0.25): Pulse {
  let { x, y, dir } = p
  let left = dist
  while (left > 0) {
    const [dx, dy] = STEP[dir]
    const pos = dx ? x : y
    const sign = dx || dy
    // distance to the next junction along the current direction
    const toNext = sign > 0 ? GRID - (((pos % GRID) + GRID) % GRID) || GRID : ((pos % GRID) + GRID) % GRID || GRID
    const move = Math.min(left, toNext)
    x += dx * move
    y += dy * move
    left -= move
    if (move === toNext) {
      // snap exactly onto the junction to avoid float drift
      x = Math.round(x / GRID) * GRID
      y = Math.round(y / GRID) * GRID
      if (rand() < turnChance) dir = TURNS[dir][rand() < 0.5 ? 0 : 1]
    }
  }
  return { ...p, x, y, dir }
}
