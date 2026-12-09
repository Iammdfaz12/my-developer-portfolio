import { useId, useState } from 'react'
import { profile } from '../data/profile'
import { stagger } from '../lib/utils'
import { Corners } from '../components/ui/Corners'
import { Panel } from '../components/ui/Panel'
import { Section } from '../components/ui/Section'
import type { Experience as Entry } from '../types/content'

/** 26px box with faint corner marks; a plus that turns into a minus when open. */
function ToggleIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative grid size-[26px] shrink-0 place-items-center border border-fg/5">
      <Corners tone="border-line" pop={false} />
      <span className={`absolute h-px w-3.5 transition-colors ${open ? 'bg-muted' : 'bg-accent'}`} />
      <span
        className={`absolute h-3.5 w-px bg-accent transition-transform duration-300 ${open ? 'scale-y-0' : 'scale-y-100'}`}
      />
    </span>
  )
}

function ExperienceItem({ entry, open, onToggle, index }: { entry: Entry; open: boolean; onToggle: () => void; index: number }) {
  const bodyId = useId()

  return (
    <Panel as="li" corners={false} delay={stagger(index, 90)} className="gap-0! p-0!">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={bodyId}
          className="flex w-full items-center gap-4 p-4 pb-3 text-left"
        >
          <span className="flex flex-1 flex-col gap-1">
            <span className="uppercase">{entry.period}</span>
            <span className="heading">
              {entry.role} · {entry.company}
            </span>
          </span>
          <ToggleIcon open={open} />
        </button>
      </h3>
      {/* grid-rows 0fr → 1fr animates height without measuring */}
      <div
        id={bodyId}
        className={`grid transition-[grid-template-rows] duration-400 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="px-4 pb-4">
            <p>{entry.summary}</p>
            {entry.highlights && entry.highlights.length > 0 && (
              <ul className="mt-3 flex flex-col gap-1">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">
                      +
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <span className="block h-1" aria-hidden="true" />
    </Panel>
  )
}

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Section id="experience">
      <ol className="flex flex-col gap-4">
        {profile.experience.map((e, i) => (
          <ExperienceItem
            key={`${e.company}-${e.period}`}
            entry={e}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </ol>
    </Section>
  )
}
