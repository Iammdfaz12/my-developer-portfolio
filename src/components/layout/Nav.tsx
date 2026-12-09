import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { profile, sections } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Clock } from '../fx/Clock'
import { Corners } from '../ui/Corners'
import { CodeMarkIcon, DownloadIcon } from '../ui/SkillIcon'

const ids = sections.map((s) => s.id)

/**
 * Nav links. The first screen (profile, biography, principles, performance) is one "About" link;
 * a link is active while any of its sections is the current one.
 */
const links = [
  { label: 'About', to: 'profile', covers: ['profile', 'biography', 'principles', 'performance'] },
  { label: 'Stack', to: 'stack', covers: ['stack'] },
  { label: 'Experience', to: 'experience', covers: ['experience'] },
  { label: 'Projects', to: 'projects', covers: ['projects'] },
  { label: 'Process', to: 'process', covers: ['process'] },
  { label: 'Contact', to: 'contact', covers: ['contact'] },
] satisfies { label: string; to: (typeof ids)[number]; covers: (typeof ids)[number][] }[]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-sm/[1.4] whitespace-nowrap text-muted uppercase">
      <CodeMarkIcon className="size-4 text-accent" />
      <span>
        {profile.brand.text} <span className="text-accent">{profile.brand.accent}</span>
        <span className="sr-only"> – {profile.name}, home</span>
      </span>
    </Link>
  )
}

export function Nav() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  // Escape or a tap outside closes the menu; focus goes into it on open, back to the button on Escape
  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!menuRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-[54px] max-w-[1576px] items-stretch justify-between gap-4 pl-4 sm:px-8">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex">
              {links.map((l) => {
                const isActive = (l.covers as string[]).includes(active ?? '')
                return (
                  <li key={l.to}>
                    <Link
                      to={`/#${l.to}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group/nav relative flex h-9 items-center px-3 text-sm/[1.4] uppercase transition-colors duration-200 hover:bg-accent/50 hover:text-fg ${
                        isActive ? 'bg-accent/50 text-fg' : 'text-muted'
                      }`}
                    >
                      <Corners
                        tone="border-muted"
                        pop={false}
                        className={isActive ? 'opacity-100' : 'opacity-0 group-hover/nav:opacity-100'}
                      />
                      {l.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((o) => !o)}
            className="relative flex h-9 items-center px-3 text-sm/[1.4] text-muted uppercase transition-colors hover:bg-accent/50 hover:text-fg aria-expanded:bg-accent/50 aria-expanded:text-fg lg:hidden"
          >
            <Corners tone="border-muted" pop={false} />
            {open ? 'Close' : 'Menu'}
          </button>
          <p className="label hidden items-center gap-3 xl:flex">
            <span>{profile.location}</span>
            <span className="tracking-[0.04em] text-accent tabular-nums">
              <Clock timeZone={profile.timeZone} />
            </span>
          </p>
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              download={`${profile.name} CV.pdf`}
              className="flex items-center gap-2 self-stretch bg-accent px-3.5 text-sm/[1.4] whitespace-nowrap text-bg uppercase transition-colors hover:bg-fg"
            >
              <DownloadIcon className="size-4" /> <span className="hidden sm:inline">Download</span> CV
            </a>
          )}
        </div>
      </div>

      {/* Mobile and tablet: section list under the header */}
      <div
        ref={menuRef}
        id={menuId}
        hidden={!open}
        className="border-t border-line bg-bg/95 backdrop-blur-md lg:hidden"
      >
        <nav aria-label="Sections">
          <ul className="mx-auto grid max-w-[1576px] gap-px px-4 py-3 sm:grid-cols-2 sm:px-8">
            {links.map((l) => {
              const isActive = (l.covers as string[]).includes(active ?? '')
              return (
                <li key={l.to}>
                  <Link
                    to={`/#${l.to}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center gap-4 px-3 py-2.5 uppercase transition-colors hover:bg-accent/50 hover:text-fg ${
                      isActive ? 'bg-accent/50 text-fg' : 'text-muted'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
