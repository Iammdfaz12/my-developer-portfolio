import { useEffect, useState } from 'react'
import { pad } from '../../lib/utils'

function parts(date: Date, timeZone?: string) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: timeZone || undefined,
    }).format(date)
  } catch {
    return date.toLocaleTimeString('en-GB', { hour12: false }) // bad timeZone value
  }
}

/** Live HH:MM:SS clock (add `ms` for milliseconds). `timeZone` is an IANA name such as "Asia/Kolkata"; empty = visitor's time. */
export function Clock({ timeZone, ms = false }: { timeZone?: string; ms?: boolean }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), ms ? 47 : 1000)
    return () => clearInterval(id)
  }, [ms])

  return (
    // Screen readers get the time once, not every tick.
    <time dateTime={now.toISOString()} className="tabular-nums" aria-hidden="true">
      {parts(now, timeZone)}
      {ms && `:${pad(now.getMilliseconds(), 3)}`}
    </time>
  )
}
