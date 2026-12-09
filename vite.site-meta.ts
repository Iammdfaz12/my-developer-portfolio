import type { Plugin } from 'vite'

/**
 * Link previews and search basics.
 * - Replaces __SITE_URL__ in index.html with VITE_SITE_URL (your live address, e.g. https://mohamedfazil.dev).
 * - Emits robots.txt and sitemap.xml at build time.
 * - Preloads the two fonts used at the top of the page.
 * Without VITE_SITE_URL the build still works, but prints a warning: link previews need the full address.
 */
export function siteMeta(siteUrl: string | undefined): Plugin {
  const url = (siteUrl ?? '').replace(/\/+$/, '')
  let isBuild = false

  return {
    name: 'site-meta',
    configResolved(config) {
      isBuild = config.command === 'build'
      if (isBuild && !url)
        config.logger.warn(
          '\n[site-meta] VITE_SITE_URL is not set: link previews (og:image) and the sitemap need your live address. Set it in .env (see .env.example).\n',
        )
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // a canonical link must be absolute: leave it out until the live address is known
        let out = url ? html : html.replace(/\s*<link rel="canonical"[^>]*>/, '')
        out = out.replaceAll('__SITE_URL__', url)
        if (ctx.bundle) {
          const fonts = Object.keys(ctx.bundle).filter((f) =>
            /(jetbrains-mono-latin-400-normal|space-grotesk-latin-600-normal)-[^/]*\.woff2$/.test(f),
          )
          const links = fonts
            .map((f) => `    <link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`)
            .join('\n')
          out = out.replace('</title>', `</title>\n${links}`)
        }
        return out
      },
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(url ? [`Sitemap: ${url}/sitemap.xml`] : [])].join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (url) {
        const today = new Date().toISOString().slice(0, 10)
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
    },
  }
}
