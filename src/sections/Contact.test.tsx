import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { Contact } from './Contact'

describe('Contact form', () => {
  it('drops submissions that tick the hidden honeypot box, without sending anything', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const { container } = render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    )
    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Bot' } })
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'bot@example.com' } })
    fireEvent.change(screen.getByPlaceholderText('Message'), { target: { value: 'spam' } })
    const honeypot = container.querySelector<HTMLInputElement>('input[name="botcheck"]')!
    honeypot.checked = true
    fireEvent.submit(container.querySelector('form')!)

    expect(fetchSpy).not.toHaveBeenCalled()
    expect(screen.getByRole('status')).toHaveTextContent('Message sent')
    fetchSpy.mockRestore()
  })
})
