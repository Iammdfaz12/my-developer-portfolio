import { fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Cursor } from './Cursor'

const fakeMatchMedia = (matches: boolean) =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('pointer: fine') ? matches : false,
    addEventListener() {},
    removeEventListener() {},
  }))

describe('Cursor', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renders nothing on touch screens', () => {
    fakeMatchMedia(false)
    const { container } = render(<Cursor />)
    expect(container).toBeEmptyDOMElement()
    expect(document.documentElement).not.toHaveClass('custom-cursor')
  })

  it('reacts to links, and restores the normal cursor when removed', () => {
    fakeMatchMedia(true)
    const { container, unmount } = render(
      <>
        <a href="#x">link</a>
        <Cursor />
      </>,
    )
    expect(document.documentElement).toHaveClass('custom-cursor')
    const layer = container.querySelector('[data-cursor]')!
    expect(layer).toHaveAttribute('data-hover', 'false')

    fireEvent.pointerOver(container.querySelector('a')!)
    expect(layer).toHaveAttribute('data-hover', 'true')

    unmount()
    expect(document.documentElement).not.toHaveClass('custom-cursor')
  })
})
