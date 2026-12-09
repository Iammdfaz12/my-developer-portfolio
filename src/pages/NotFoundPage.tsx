import { useLocation } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Panel } from '../components/ui/Panel'
import { SmartLink } from '../components/ui/SmartLink'

export function NotFoundPage() {
  const { pathname } = useLocation()
  useDocumentTitle('404')

  return (
    <Panel label="Error / 404" className="mx-auto my-16 w-full max-w-xl">
      <h1 className="font-display text-4xl font-semibold text-fg uppercase">404: not found</h1>
      <p>
        <span className="text-accent">&gt;</span> cd {pathname}
        <br />
        <span className="text-accent">&gt;</span> error: no such file or directory
        <span className="animate-blink text-accent">_</span>
      </p>
      <p className="uppercase">
        <SmartLink href="/">← Return to home</SmartLink>
      </p>
    </Panel>
  )
}
