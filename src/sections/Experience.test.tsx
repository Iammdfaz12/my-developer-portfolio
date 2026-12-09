import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from '../data/profile'
import { Experience } from './Experience'

describe('Experience accordion', () => {
  it('opens the first entry and lets one entry be open at a time', () => {
    render(<Experience />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(profile.experience.length)
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
    expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(buttons[1])
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')
    expect(buttons[1]).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(buttons[1])
    expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')
  })
})
