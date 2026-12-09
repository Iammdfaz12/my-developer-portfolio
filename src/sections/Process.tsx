import { profile } from '../data/profile'
import { pad, stagger } from '../lib/utils'
import { CodeTyper } from '../components/fx/CodeTyper'
import { Panel } from '../components/ui/Panel'
import { Section } from '../components/ui/Section'
import { TagList } from '../components/ui/Tag'

const steps = profile.process

/** Snippet typed out in the editor panel, built from the same steps as the cards. */
const snippet = `import { deploy } from "./release"

export const process = [
${steps.map((s, i) => `  { step: ${i + 1}, name: "${s.name}" },`).join('\n')}
]

export default function Project(brief) {
  const plan = discover(brief)
  return deploy(test(build(plan)))
}`

export function Process() {
  return (
    <>
      <Section id="process">
        {/* Pipeline strip above the cards (desktop): one line, a node over each step */}
        <div aria-hidden="true" className="relative hidden grid-cols-5 gap-4 xl:grid">
          <span className="absolute inset-x-0 top-1/2 h-px bg-accent/40" />
          {steps.map((s) => (
            <span key={s.name} className="relative flex justify-center">
              <span className="size-2.5 bg-accent shadow-[0_0_8px_var(--color-accent)]" />
            </span>
          ))}
        </div>
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {steps.map((s, i) => (
            <Panel
              as="li"
              key={s.name}
              corners="faint"
              delay={stagger(i, 100)}
              className="group hover:bg-accent/5 md:last:odd:col-span-2 xl:last:odd:col-span-1"
            >
              <span className="stat text-accent">{pad(i + 1)}</span>
              <h3 className="heading transition-colors group-hover:text-accent">{s.name}</h3>
              <p className="flex-1 transition-colors group-hover:text-fg">{s.text}</p>
              <TagList items={s.gives} label={`What you get from ${s.name}`} />
            </Panel>
          ))}
        </ol>
      </Section>

      <Panel className="p-0!" aria-label="Code editor">
        <CodeTyper code={snippet} filename="process.ts" />
      </Panel>
    </>
  )
}
