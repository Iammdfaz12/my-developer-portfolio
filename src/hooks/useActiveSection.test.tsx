import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useActiveSection } from './useActiveSection'

const ids = ['one', 'two', 'three'] as const

function Probe() {
  return <p data-testid="active">{useActiveSection(ids) ?? 'none'}</p>
}

/** Lays out the three sections with the given viewport-relative tops, and sets scroll state. */
function setup(tops: number[], scrollY: number, scrollHeight = 5000) {
  document.body.innerHTML = ''
  ids.forEach((id, i) => {
    const el = document.createElement('section')
    el.id = id
    el.getBoundingClientRect = () => ({ top: tops[i] }) as DOMRect
    document.body.appendChild(el)
  })
  Object.defineProperty(window, 'scrollY', { value: scrollY, configurable: true })
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: scrollHeight, configurable: true })
}

async function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Probe />
    </MemoryRouter>,
    { container: document.body.appendChild(document.createElement('div')) },
  )
  await act(() => new Promise((r) => requestAnimationFrame(() => r(undefined))))
  return screen.getByTestId('active').textContent
}

afterEach(() => vi.restoreAllMocks())

describe('useActiveSection', () => {
  it('picks the first section at the top of the page', async () => {
    setup([50, 300, 900], 0)
    expect(await renderAt('/')).toBe('one')
  })

  it('picks the last section that has scrolled past the nav', async () => {
    setup([-600, 80, 700], 1200)
    expect(await renderAt('/')).toBe('two')
  })

  it('picks the last section at the bottom of the page', async () => {
    setup([-2000, -900, 400], 4200, 5000) // 4200 + 800 = scrollHeight
    expect(await renderAt('/')).toBe('three')
  })

  it('highlights nothing on other pages', async () => {
    setup([50, 300, 900], 0)
    expect(await renderAt('/projects/x')).toBe('none')
  })
})
