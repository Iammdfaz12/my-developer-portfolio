import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { Nav } from './Nav'

const renderNav = () =>
  render(
    <MemoryRouter>
      <Nav />
    </MemoryRouter>,
  )

describe('mobile menu', () => {
  it('opens and closes with the button', () => {
    renderNav()
    const button = screen.getByRole('button', { name: 'Menu' })
    const menu = document.getElementById(button.getAttribute('aria-controls')!)!
    expect(menu).not.toBeVisible()

    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(menu).toBeVisible()
    expect([...menu.querySelectorAll('a')].map((a) => a.textContent)).toEqual([
      'About',
      'Stack',
      'Experience',
      'Projects',
      'Process',
      'Contact',
    ])

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(menu).not.toBeVisible()
  })

  it('closes on Escape and returns focus to the button', () => {
    renderNav()
    const button = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(button)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })

  it('closes when a section link is tapped', () => {
    renderNav()
    const button = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(button)
    const menu = document.getElementById(button.getAttribute('aria-controls')!)!
    fireEvent.click(menu.querySelector('a')!)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('desktop nav', () => {
  it('shows section names, not numbers, and links About to the first screen', () => {
    renderNav()
    const nav = screen.getAllByRole('navigation', { name: 'Sections' })[0]
    const about = [...nav.querySelectorAll('a')].find((a) => a.textContent === 'About')!
    expect(about).toHaveAttribute('href', '/#profile')
    expect(nav.textContent).not.toMatch(/\d{3}/)
  })
})
