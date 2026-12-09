// Renders scripts/og-image.html to public/og-image.png (1200×630) with headless Chrome,
// filling in your name, role, location, status and photo from src/data/profile.ts.
// Usage: npm run og   (set CHROME_PATH if Chrome isn't at /usr/bin/google-chrome)
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const out = join(root, 'public/og-image.png')
const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome'
const fileUrl = (p) => pathToFileURL(join(root, p)).href
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// Load the TypeScript profile data through Vite (no browser, no HTTP server)
const vite = await createServer({ root, server: { middlewareMode: true }, logLevel: 'error' })
const { profile } = await vite.ssrLoadModule('/src/data/profile.ts')
await vite.close()

const values = {
  name: esc(profile.name),
  role: esc(profile.role),
  meta: esc(`${profile.location} · ${profile.status}`),
  brandText: esc(profile.brand.text),
  brandAccent: esc(profile.brand.accent),
  photo: fileUrl(join('public', profile.photo)),
  monoRegular: fileUrl('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2'),
  monoMedium: fileUrl('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2'),
  display: fileUrl('node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff2'),
}

const work = mkdtempSync(join(tmpdir(), 'og-'))
try {
  const html = readFileSync(join(root, 'scripts/og-image.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => values[k] ?? '')
  const page = join(work, 'og.html')
  writeFileSync(page, html)
  execFileSync(
    chrome,
    [
      '--headless=new',
      `--user-data-dir=${join(work, 'profile')}`, // own profile: never attaches to a browser you have open
      '--no-first-run',
      '--disable-gpu',
      '--allow-file-access-from-files',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=3000',
      `--screenshot=${out}`,
      pathToFileURL(page).href,
    ],
    { stdio: 'ignore', timeout: 60_000 },
  )
  console.log(`Wrote ${out}`)
} finally {
  rmSync(work, { recursive: true, force: true })
}
