import { profile } from '../data/profile'
import { stagger } from '../lib/utils'
import { LevelBar } from '../components/ui/LevelBar'
import { Panel } from '../components/ui/Panel'
import { Section } from '../components/ui/Section'
import { SkillIcon } from '../components/ui/SkillIcon'
import type { Skill } from '../types/content'

/** Group heading row: accent title on the left, optional count on the right, dotted rule below. */
function GroupHeader({ id, title, count }: { id: string; title: string; count?: number }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-dotted border-line pb-2 text-base/[1.4] uppercase">
      <h3 id={id} className="text-accent">
        {title}
      </h3>
      {count !== undefined && <span>{count} items</span>}
    </div>
  )
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const years = skill.years > 0 ? ` / ${skill.years} ${skill.years === 1 ? 'year' : 'years'}` : ''
  return (
    <Panel as="li" corners={false} delay={stagger(index, 40)} className="group hover:bg-accent/15">
      <div className="flex items-center gap-2">
        <SkillIcon icon={skill.icon} className="size-6 text-fg/80 transition-colors group-hover:text-accent" />
        <h4 className="text-base/[1.4] text-fg transition-colors group-hover:text-accent">{skill.name}</h4>
      </div>
      <p className="label">
        {skill.proficiency}
        {years}
      </p>
      <LevelBar value={skill.level} label={`${skill.name}: ${skill.proficiency}`} />
    </Panel>
  )
}

export function Skills() {
  return (
    <Section id="stack">
      <div className="grid gap-4 lg:grid-cols-2">
        {profile.skills.map((group) => (
          <section key={group.title} aria-labelledby={`skills-${group.title}`} className="flex flex-col gap-4">
            <GroupHeader id={`skills-${group.title}`} title={group.title} count={group.items.length} />
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {group.items.map((s, i) => (
                <SkillCard key={s.name} skill={s} index={i} />
              ))}
            </ul>
          </section>
        ))}

        {profile.tags.map((group) => (
          <Panel as="section" key={group.title} corners={false} aria-labelledby={`tags-${group.title}`}>
            <GroupHeader id={`tags-${group.title}`} title={group.title} />
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {group.items.map((t) => (
                <li key={t} className="chip truncate text-center transition-colors hover:border-accent/50 hover:text-fg">
                  {t}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Section>
  )
}
