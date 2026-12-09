import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { SmartLink } from './SmartLink'

const renderLink = (href?: string) =>
  render(
    <MemoryRouter>
      <SmartLink href={href}>Go</SmartLink>
    </MemoryRouter>,
  )

describe('SmartLink', () => {
  it('renders nothing when href is empty', () => {
    const { container } = renderLink('')
    expect(container).toBeEmptyDOMElement()
  })

  it('opens external links in a new tab without a referrer', () => {
    renderLink('https://github.com/example')
    const link = screen.getByRole('link', { name: /go/i })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('keeps internal routes in the same tab', () => {
    renderLink('/projects/alpha')
    const link = screen.getByRole('link', { name: 'Go' })
    expect(link).toHaveAttribute('href', '/projects/alpha')
    expect(link).not.toHaveAttribute('target')
  })

  it('treats mailto links as plain anchors', () => {
    renderLink('mailto:someone@example.com')
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('href', 'mailto:someone@example.com')
  })
})
