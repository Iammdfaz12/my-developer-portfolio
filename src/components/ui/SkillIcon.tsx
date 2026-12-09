import type { Icon } from '../../types/content'

/** Brand icon from simple-icons, or a generic code glyph when there isn't one. */
export function SkillIcon({ icon, className = 'size-4' }: { icon?: Icon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 fill-current ${className}`}>
      {icon ? (
        <path d={icon.path} />
      ) : (
        <path d="M8.7 16.6 4.1 12l4.6-4.6L7.3 6 1.3 12l6 6 1.4-1.4Zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4Z" />
      )}
    </svg>
  )
}

export function DownloadIcon({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current ${className}`} strokeWidth={2}>
      <path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowUpRightIcon({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current ${className}`} strokeWidth={2}>
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="square" />
    </svg>
  )
}

/** Speech bubble with a code glyph, for the message form header. */
export function MessageCodeIcon({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current ${className}`} strokeWidth={1.6}>
      <path d="M4 4h16v12H9l-5 4V4Z" strokeLinejoin="round" />
      <path d="m10 8-2 2 2 2m4-4 2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** "</>" mark used in the nav logo. */
export function CodeMarkIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current ${className}`} strokeWidth={2}>
      <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
