import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from '../data/profile'
import { Process } from './Process'

describe('Process section', () => {
  it('lists every step in order, numbered from 01', () => {
    render(<Process />)
    const steps = screen.getAllByRole('heading', { level: 3 })
    expect(steps.map((h) => h.textContent)).toEqual(profile.process.map((s) => s.name))
    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText(String(profile.process.length).padStart(2, '0'))).toBeInTheDocument()
  })
})
