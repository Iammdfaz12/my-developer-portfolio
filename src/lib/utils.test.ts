import { describe, expect, it } from 'vitest'
import { buildMailto, initials, isExternal, pad, sectionLabel, sectionNumber, stagger } from './utils'

describe('pad', () => {
  it('zero-pads to the given width', () => {
    expect(pad(3)).toBe('03')
    expect(pad(7, 3)).toBe('007')
    expect(pad(123, 2)).toBe('123')
  })
})

describe('initials', () => {
  it('takes the first letter of the first two words', () => {
    expect(initials('jane quinn doe')).toBe('JQ')
  })
  it('ignores placeholder brackets and extra spaces', () => {
    expect(initials('[YOUR  NAME]')).toBe('YN')
  })
  it('returns an empty string for empty input', () => {
    expect(initials('')).toBe('')
  })
})

describe('sectionNumber', () => {
  it('numbers sections from 001 in nav order', () => {
    expect(sectionNumber('profile')).toBe('001')
    expect(sectionNumber('process')).toBe('008')
    expect(sectionNumber('contact')).toBe('009')
  })
})

describe('isExternal', () => {
  it('detects http(s) URLs only', () => {
    expect(isExternal('https://example.com')).toBe(true)
    expect(isExternal('HTTP://example.com')).toBe(true)
    expect(isExternal('/projects/a')).toBe(false)
    expect(isExternal('mailto:a@b.c')).toBe(false)
  })
})

describe('stagger', () => {
  it('steps the delay and caps it', () => {
    expect(stagger(0)).toBe(0)
    expect(stagger(2)).toBe(120)
    expect(stagger(100)).toBe(480)
    expect(stagger(3, 100, 250)).toBe(250)
  })
})

describe('sectionLabel', () => {
  it('combines the frame title and number', () => {
    expect(sectionLabel('stack')).toBe('Tech_stack / 005')
  })
})

describe('buildMailto', () => {
  it('puts the form fields into an encoded subject and body', () => {
    const url = buildMailto('mailto:me@example.com', {
      name: 'Asha & Co',
      email: 'asha@example.com',
      company: '',
      message: 'Hello?',
    })
    expect(url.startsWith('mailto:me@example.com?subject=')).toBe(true)
    const params = new URLSearchParams(url.split('?')[1])
    expect(params.get('subject')).toBe('Portfolio enquiry from Asha & Co')
    expect(params.get('body')).toBe('Hello?\nName: Asha & Co\nEmail: asha@example.com')
  })

  it('drops any query already on the email link', () => {
    expect(buildMailto('mailto:me@example.com?subject=x', {})).toMatch(/^mailto:me@example\.com\?subject=Portfolio%20enquiry&body=/)
  })
})
