import type { ReactNode } from 'react'

export function Tag({ children }: { children: ReactNode }) {
  return <span className="chip inline-block">{children}</span>
}

export function TagList({ items, label = 'Tech stack' }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-4" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  )
}
