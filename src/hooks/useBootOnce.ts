import { useCallback, useState } from 'react'

const KEY = 'boot-seen'

function shouldBoot(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return false // storage blocked: don't risk replaying on every page load
  }
}

/** Boot screen shows once per browser tab, and never when reduced motion is on. */
export function useBootOnce() {
  const [booting, setBooting] = useState(shouldBoot)
  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* ignore */
    }
    setBooting(false)
  }, [])
  return { booting, finish }
}
