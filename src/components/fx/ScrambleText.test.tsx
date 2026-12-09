import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ScrambleText } from './ScrambleText'

describe('ScrambleText', () => {
  it('always exposes the real text to assistive tech', () => {
    render(<ScrambleText text="Open to work" />)
    expect(screen.getByText('Open to work', { selector: '.sr-only' })).toBeInTheDocument()
  })
})
