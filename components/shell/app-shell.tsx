import type { ReactNode } from 'react'
import { MobileNav } from '@/components/shell/mobile-nav'
import { PlayerBar } from '@/components/shell/player-bar'
import { Sidebar } from '@/components/shell/sidebar'
import { Topbar } from '@/components/shell/topbar'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip">
      <Sidebar />
      <div className="min-w-0 lg:ps-60">
        <Topbar />
        <main className="min-w-0 px-4 pt-5 pb-48 sm:px-6 lg:px-8 lg:pt-6 lg:pb-36">{children}</main>
      </div>
      <PlayerBar />
      <MobileNav />
    </div>
  )
}
