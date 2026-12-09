import { profile } from '../../data/profile'
import { ActionLink } from '../ui/ActionLink'

const YEAR = new Date().getFullYear()
const STATUS = ['Firewall active', 'Secure channel', 'Node online']

/** Square status light: a faint 12px box with a solid 8px centre. */
export function StatusLight() {
  return (
    <span aria-hidden="true" className="grid size-3 shrink-0 place-items-center bg-accent/20">
      <span className="size-2 animate-pulse bg-accent" />
    </span>
  )
}

export function Footer() {
  return (
    <footer className="mt-4 border-t border-line bg-bg/80 backdrop-blur-md">
      <div className="label mx-auto flex max-w-[1576px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-8">
        <span className="text-accent">
          © {YEAR} {profile.name} · {profile.brand.text} {profile.brand.accent} v1.0
        </span>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="System status (decorative)">
          {STATUS.map((s) => (
            <li key={s} className="flex items-center gap-1.5">
              <StatusLight /> {s}
            </li>
          ))}
        </ul>
        <ActionLink href="/#profile" className="label! h-7">
          Back to top
        </ActionLink>
      </div>
    </footer>
  )
}
