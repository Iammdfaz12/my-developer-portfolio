import { profile } from '../data/profile'
import { stagger } from '../lib/utils'
import { ProjectCover } from '../components/fx/ProjectCover'
import { ActionLink } from '../components/ui/ActionLink'
import { Panel } from '../components/ui/Panel'
import { Section } from '../components/ui/Section'
import { TagList } from '../components/ui/Tag'

export function Projects() {
  return (
    <Section id="projects">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {profile.projects.map((p, i) => (
          <Panel
            as="li"
            key={p.name}
            corners="faint"
            delay={stagger(i, 100)}
            className="group gap-8! hover:bg-accent/5"
          >
            <div
              aria-hidden="true"
              className="relative block aspect-[2/1] overflow-hidden sm:aspect-[5/2] md:aspect-[2/1] lg:aspect-[5/2] border border-[#222] bg-bg text-accent"
            >
              {p.cover ? (
                <img
                  src={p.cover}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover grayscale transition duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="size-full transition duration-500 group-hover:scale-[1.03]">
                  <ProjectCover sketch={p.sketch} />
                </div>
              )}
              {/* green tint on hover */}
              <span className="absolute inset-0 bg-accent/0 mix-blend-color transition-colors duration-500 group-hover:bg-accent/40" />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="heading transition-colors group-hover:text-accent">{p.name}</h3>
                <span className="shrink-0 text-accent uppercase">
                  {p.builtAt} / {p.type}
                </span>
              </div>
              <p className="label -mt-2 text-muted">{p.kind}</p>
              <p className="transition-colors group-hover:text-fg">{p.summary}</p>
            </div>

            <TagList items={p.stack} />

            {(p.links.live || p.links.repo) && (
              <div className="flex flex-wrap">
                <ActionLink href={p.links.live}>Live preview</ActionLink>
                <ActionLink href={p.links.repo}>GitHub</ActionLink>
              </div>
            )}
          </Panel>
        ))}
      </ul>
    </Section>
  )
}
