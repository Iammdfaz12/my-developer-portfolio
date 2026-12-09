import type { IndexHtmlTransformHook } from 'vite'
import { describe, expect, it } from 'vitest'
import { siteMeta } from './vite.site-meta.ts'

const html = '<title>x</title><link rel="canonical" href="__SITE_URL__/" /><meta property="og:image" content="__SITE_URL__/og-image.png" />'
const transform = (url?: string) => {
  const hook = siteMeta(url).transformIndexHtml as { handler: IndexHtmlTransformHook }
  return hook.handler.call({} as never, html, { path: '/', filename: 'index.html' }) as string
}

describe('siteMeta', () => {
  it('fills in absolute URLs when the live address is set', () => {
    const out = transform('https://example.dev/')
    expect(out).toContain('href="https://example.dev/"')
    expect(out).toContain('content="https://example.dev/og-image.png"')
  })

  it('drops the canonical link and keeps relative paths without an address', () => {
    const out = transform(undefined)
    expect(out).not.toContain('canonical')
    expect(out).toContain('content="/og-image.png"')
    expect(out).not.toContain('__SITE_URL__')
  })
})
