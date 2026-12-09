import { sections, type SectionId } from '../data/profile'

/** 1 → "01", or "001" with width 3 */
export function pad(n: number, width = 2): string {
  return String(n).padStart(width, '0')
}

/** "[Jane Q. Doe]" → "JQ" (brackets from placeholders are ignored) */
export function initials(name: string): string {
  return name
    .replace(/[[\]]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

/** Section's position in the nav as "001", "002", … */
export function sectionNumber(id: SectionId): string {
  return pad(sections.findIndex((s) => s.id === id) + 1, 3)
}

/** Frame label for a section, e.g. "Tech_stack / 005" */
export function sectionLabel(id: SectionId): string {
  const s = sections.find((x) => x.id === id)
  return `${s?.title ?? id} / ${sectionNumber(id)}`
}

export function sectionTagline(id: SectionId): string {
  return sections.find((x) => x.id === id)?.tagline ?? ''
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

/** Entrance delay for item i in a list: 0, 60, 120 … ms, capped so long lists don't drag. */
export function stagger(i: number, step = 60, max = 480): number {
  return Math.min(i * step, max)
}

/**
 * mailto: link with the contact form's fields as subject and body.
 * `href` is your Email contact link, e.g. "mailto:you@example.com".
 */
export function buildMailto(href: string, fields: Record<string, string>): string {
  const { name = '', email = '', company = '', message = '' } = fields
  const subject = `Portfolio enquiry${name ? ` from ${name}` : ''}`
  const body = [message, '', `Name: ${name}`, `Email: ${email}`, company && `Company/Team: ${company}`]
    .filter((line) => line !== '')
    .join('\n')
  const base = href.split('?')[0]
  return `${base}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
