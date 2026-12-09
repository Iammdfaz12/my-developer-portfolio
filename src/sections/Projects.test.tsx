import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProjectCover } from '../components/fx/ProjectCover'
import { profile } from '../data/profile'
import { Projects } from './Projects'

describe('Project covers', () => {
  it('gives every card without an image its own sketch', () => {
    const { container } = render(<Projects />)
    const shown = [...container.querySelectorAll('[data-sketch]')].map((el) => el.getAttribute('data-sketch'))
    expect(shown).toEqual(profile.projects.filter((p) => !p.cover).map((p) => p.sketch))
  })

  it('draws something for every sketch used', () => {
    for (const p of profile.projects) {
      const { container, unmount } = render(<ProjectCover sketch={p.sketch} />)
      // grid + the sketch itself: far more than an empty frame
      expect(container.querySelectorAll('svg *').length, p.name).toBeGreaterThan(20)
      unmount()
    }
  })
})
