import { useState } from 'react'
import { profile } from '../data/profile'
import { initials, pad, sectionLabel } from '../lib/utils'
import { DotBlob } from '../components/fx/DotBlob'
import { ScrambleText } from '../components/fx/ScrambleText'
import { StatusLight } from '../components/layout/Footer'
import { Barcode } from '../components/ui/Barcode'
import { Corners } from '../components/ui/Corners'
import { Panel } from '../components/ui/Panel'

/** Facts whose value is shown in the accent colour (e.g. response time). */
const ACCENT_FACT = /response/i

function Portrait() {
  return (
    <div className="relative grid aspect-[461/515] place-items-center overflow-hidden border border-accent/20 bg-bg sm:aspect-[16/10] lg:aspect-auto lg:flex-1">
      {profile.photo ? (
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={760}
          height={831}
          decoding="async"
          fetchPriority="high"
          // Cut-out portrait (transparent background) standing on the bottom edge with headroom above.
          // Black and white, darker and punchier, like the template's portrait.
          className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 brightness-[1.1] contrast-[1.05] grayscale"
        />
      ) : (
        <span className="font-display text-8xl font-semibold text-accent/60" aria-hidden="true">
          {initials(profile.name)}
        </span>
      )}
      {/* Dark vignette so a light background reads like the template's dark studio shot */}
      {profile.photo && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_38%,transparent_30%,rgb(8_10_11/0.85)_100%)]"
        />
      )}
      {/* CRT overlay: fine scanlines, faint green bands, a band sweeping down, and a dark fade at the bottom */}
      <span className="scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_56px,rgb(82_179_131/0.16)_56px,rgb(82_179_131/0.16)_57px)]"
      />
      <span
        className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-transparent via-accent/20 to-transparent"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent"
      />
      <Corners tone="border-accent/50" />
    </div>
  )
}

function ProfileCard() {
  return (
    <Panel id="profile" as="section" aria-labelledby="profile-name" label={sectionLabel('profile')} className="lg:h-full">
      <Portrait />

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2.5">
            <h1
              id="profile-name"
              className="font-display text-[26px]/[1.2] font-semibold tracking-[0.02em] text-fg uppercase"
            >
              <ScrambleText text={profile.name} duration={900} />
            </h1>
            <Barcode value={profile.name} className="h-5 w-[185px] max-w-[40%] shrink-0 text-muted" />
          </div>
          <p className="border-l-2 border-accent pl-2 uppercase">
            <ScrambleText text={profile.role} duration={1100} />
          </p>
        </div>

        <dl className="flex flex-col gap-0.5">
          {profile.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[auto_1fr] gap-x-4">
              <dt className="label">{f.label}:</dt>
              <dd className={`label text-right normal-case ${ACCENT_FACT.test(f.label) ? 'text-accent' : 'text-fg'}`}>
                {f.value}
              </dd>
            </div>
          ))}
          <div className="grid grid-cols-[auto_1fr] gap-x-4">
            <dt className="label">Status:</dt>
            <dd className="label flex items-center justify-end gap-1.5 text-accent normal-case">
              <StatusLight />
              {profile.status}
            </dd>
          </div>
        </dl>
      </div>
    </Panel>
  )
}

/** Principle row: highlights and re-decodes its text on hover (decorative only). */
function Principle({ index, text }: { index: number; text: string }) {
  const [replay, setReplay] = useState(0)

  return (
    <li
      onMouseEnter={() => setReplay((n) => n + 1)}
      className="group flex items-center gap-3 border-b border-line p-2 uppercase transition-colors duration-200 last:border-b-0 hover:bg-accent/15"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 bg-accent/30 transition-all duration-300 group-hover:w-4 group-hover:bg-accent"
      />
      <ScrambleText
        text={text}
        duration={450}
        replay={replay}
        className="flex-1 transition-colors group-hover:text-fg"
      />
      <span className="text-accent">{pad(index + 1)}</span>
    </li>
  )
}

export function Hero() {
  const half = Math.ceil(profile.principles.length / 2)
  const columns = [profile.principles.slice(0, half), profile.principles.slice(half)]

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[493fr_1003fr]">
      <ProfileCard />

      <div className="flex flex-col gap-2.5">
        <Panel
          as="section"
          id="biography"
          aria-labelledby="biography-title"
          label={sectionLabel('biography')}
          labelAs="h2"
          labelId="biography-title"
          delay={100}
        >
          <div className="flex flex-col gap-2">
            <p className="text-base/[1.4] text-fg uppercase">{profile.headline}</p>
            <div className="flex flex-col gap-5">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          {profile.quote && (
            <p className="w-fit border-x-2 border-accent bg-fg/5 py-2 pr-2 pl-3 text-accent">{profile.quote}</p>
          )}
        </Panel>

        <Panel
          as="section"
          id="principles"
          aria-labelledby="principles-title"
          label={sectionLabel('principles')}
          labelAs="h2"
          labelId="principles-title"
          delay={200}
        >
          <div className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {columns.map((items, c) => (
              <ol key={c} start={c * half + 1} className="flex flex-col">
                {items.map((p, i) => (
                  <Principle key={p} index={c * half + i} text={p} />
                ))}
              </ol>
            ))}
          </div>
        </Panel>

        <Panel
          as="section"
          id="performance"
          aria-labelledby="performance-title"
          label={sectionLabel('performance')}
          labelAs="h2"
          labelId="performance-title"
          delay={300}
          className="flex-1 overflow-hidden"
        >
          <div className="grid flex-1 items-center gap-4 sm:grid-cols-3">
            <dl className="grid grid-flow-row grid-cols-2 gap-4 sm:col-span-2 sm:grid-flow-col sm:grid-rows-3">
              {profile.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-px">
                  <dt className="label">{s.label}</dt>
                  <dd className="stat text-fg">
                    <ScrambleText text={s.value} duration={1000} />
                  </dd>
                </div>
              ))}
            </dl>
            {/* Same square size as the template's canvas; overlaps the panel padding a little, as there */}
            <DotBlob className="mx-auto -mt-4 hidden size-[236px] sm:block" />
          </div>
        </Panel>
      </div>
    </div>
  )
}
