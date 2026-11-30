import type { ReactNode } from 'react'
import { MobileNav } from '@/components/shell/mobile-nav'
import { PlayerBar } from '@/components/shell/player-bar'
import { Sidebar } from '@/components/shell/sidebar'
import { Topbar } from '@/components/shell/topbar'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <Sidebar />
      <div className="lg:ps-60">
        <Topbar />
        <main className="px-4 pt-6 pb-44 lg:px-8 lg:pb-36">{children}</main>
      </div>
      <PlayerBar />
      <MobileNav />
    </div>
  )
}
