import { createContext, useContext } from 'react'

/**
 * False while the boot screen covers the page. Entrance animations wait for it,
 * so they don't play unseen behind the overlay.
 */
export const ReadyContext = createContext(true)

export function useReady(): boolean {
  return useContext(ReadyContext)
}
