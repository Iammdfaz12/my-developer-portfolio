import { Outlet } from 'react-router'
import { useBootOnce } from '../../hooks/useBootOnce'
import { ReadyContext } from '../../hooks/useReady'
import { useScrollToHash } from '../../hooks/useScrollToHash'
import { BootScreen } from '../BootScreen'
// import { BackgroundFx } from '../fx/BackgroundFx'
import { Cursor } from '../fx/Cursor'
import { Footer } from './Footer'
import { Nav } from './Nav'

export function Layout() {
  const { booting, finish } = useBootOnce()
  useScrollToHash()

  return (
    <ReadyContext.Provider value={!booting}>
      {booting && <BootScreen onDone={finish} />}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      {/* Background animation kept off at the owner's request (10 Dec 2026). To turn it back on, restore: <BackgroundFx /> */}
      <Cursor />
      <Nav />
      <main id="main" className="mx-auto flex max-w-[1576px] flex-col gap-4 px-4 pt-4 sm:px-8">
        <Outlet />
      </main>
      <Footer />
    </ReadyContext.Provider>
  )
}
