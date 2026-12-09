import { useState, type ComponentProps } from 'react'
import { profile } from '../data/profile'
import { Globe } from '../components/fx/Globe'
import { Panel } from '../components/ui/Panel'
import { Section } from '../components/ui/Section'
import { MessageCodeIcon } from '../components/ui/SkillIcon'
import { SmartLink } from '../components/ui/SmartLink'
import { buildMailto } from '../lib/utils'

const email = profile.contact.find((c) => c.label.toLowerCase() === 'email')

const fieldClass =
  'w-full border border-line bg-bg/5 p-3 text-base/[1.2] font-normal tracking-normal text-accent outline-none transition-colors placeholder:text-fg/20 placeholder:uppercase hover:border-fg/30 focus:border-accent/70 focus-visible:outline-none'

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error' | 'unset'

const STATUS_TEXT: Record<Exclude<Status, 'idle'>, string> = {
  sending: 'Sending…',
  sent: 'Message sent. Thank you.',
  mail: 'Opening your email app…',
  error: 'Could not send the message. Please use the email link instead.',
  unset: 'The form is not set up yet. Please use the contact details instead.',
}

function MessageForm() {
  const [status, setStatus] = useState<Status>('idle')
  // With no endpoint and no mailto: link there is nowhere to send to (see formEndpoint in profile.ts).
  const canSend = Boolean(profile.formEndpoint || email?.href?.startsWith('mailto:'))

  const onSubmit: ComponentProps<typeof Panel>['onSubmit'] = async (e) => {
    e.preventDefault()
    const form = e.currentTarget as HTMLFormElement
    const { botcheck, ...data } = Object.fromEntries(new FormData(form)) as Record<string, string>

    // Honeypot: people never see this box, bots tick it. Pretend it worked.
    if (botcheck) {
      setStatus('sent')
      return
    }

    if (!canSend) {
      setStatus('unset')
      return
    }

    if (!profile.formEndpoint) {
      window.location.href = buildMailto(email?.href ?? '', data)
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          ...(profile.formAccessKey && { access_key: profile.formAccessKey }),
          subject: `Portfolio enquiry from ${data.name}`,
          from_name: `${profile.name} portfolio`,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Panel as="form" corners={false} aria-labelledby="message-title" onSubmit={onSubmit}>
      <h3 id="message-title" className="flex items-center gap-2.5 text-base/[1.4] text-accent uppercase">
        <MessageCodeIcon className="size-6" />
        New_message.sys
      </h3>

      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="sr-only">Name</span>
          <input name="name" required autoComplete="name" placeholder="Name" className={fieldClass} />
        </label>
        <label>
          <span className="sr-only">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="Email" className={fieldClass} />
        </label>
      </div>
      <label>
        <span className="sr-only">Company or team</span>
        <input name="company" autoComplete="organization" placeholder="Company/Team" className={fieldClass} />
      </label>
      <div className="flex gap-4">
        <label className="flex-1">
          <span className="sr-only">Message</span>
          <textarea name="message" required placeholder="Message" className={`${fieldClass} block h-40 resize-y`} />
        </label>
        <Globe className="hidden size-40 shrink-0 sm:block" />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="h-[34px] bg-accent text-sm/[1.4] text-bg uppercase transition-colors hover:bg-fg disabled:opacity-60"
      >
        Submit
      </button>
      <p role="status" className="label -mt-2 min-h-4 empty:hidden">
        {status !== 'idle' && STATUS_TEXT[status]}
      </p>
    </Panel>
  )
}

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Panel corners={false} className="gap-8!">
          <h3 className="sr-only">{profile.contactHeadline}</h3>
          <div className="flex flex-col gap-5">
            {profile.contactText.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="flex flex-col gap-4">
            {profile.contact.map((c) => (
              <div key={c.label} className="flex flex-wrap justify-between gap-x-2.5 gap-y-1 border-b border-line pb-2 last:border-b-0">
                <dt className="text-accent uppercase">{c.label}</dt>
                <dd className="ml-auto text-right [overflow-wrap:anywhere] text-fg">
                  {c.href ? (
                    <SmartLink href={c.href} arrow={false} className="transition-colors hover:text-accent">
                      {c.value}
                    </SmartLink>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>

        <MessageForm />
      </div>
    </Section>
  )
}
