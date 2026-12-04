'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Download, Gem, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/logo'
import { EqBars } from '@/components/eq-bars'
import { NAV_ITEMS } from '@/components/shell/nav-items'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { usePlayer } from '@/components/providers/player-provider'
import { APK_URL, DISCORD_URL } from '@/lib/config'
import { formatNumber, getLevel, levelProgress, pad2 } from '@/lib/rp'

export function isActive(pathname: string, href: string) {
  const clean = pathname.replace(/\/$/, '') || '/'
  return href === '/' ? clean === '/' : clean === href || clean.startsWith(`${href}/`)
}

export function Sidebar() {
  const pathname = usePathname()
  const { user, profile } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const { playing } = usePlayer()
  const earned = profile?.totalEarned ?? 0

  return (
    <aside className="fixed inset-y-0 start-0 z-30 hidden w-60 flex-col overflow-y-auto border-e border-white/10 bg-sidebar/80 p-4 backdrop-blur-xl lg:flex">
      <Link href="/" className="px-2 py-2" aria-label="R4Vn Music home">
        <Logo />
      </Link>

      <nav aria-label="Main" className="mt-8 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`press flex h-11 items-center gap-3 rounded-full px-4 text-sm font-medium ${
                active ? 'bubble text-foreground' : 'text-muted-foreground hover:bg-white/8 hover:text-foreground'
              }`}
            >
              <item.icon className="size-5 shrink-0" aria-hidden="true" />
              {item.label}
              {item.badge && (
                <span className="ms-auto rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        <div className="panel p-4">
          <p className="text-xs text-muted-foreground">R4Vn Points</p>
          {user && profile ? (
            <>
              <p className="mt-1 flex items-center gap-2 text-xl font-bold text-primary">
                <Gem className="size-5 fill-primary/30" aria-hidden="true" />
                {formatNumber(profile.rp)} <span className="text-sm">RP</span>
              </p>
              <p className="mt-2 text-xs">Level {pad2(getLevel(earned).level)}</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${levelProgress(earned)}%` }} />
              </div>
            </>
          ) : (
            <Button size="sm" className="mt-2 w-full" onClick={openAuthDialog}>
              Sign in to earn RP
            </Button>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <EqBars playing={playing} className="text-primary" />
          Listen. Customize. Create.
        </div>

        <div className="flex items-center justify-between gap-2">
          <Button variant="secondary" size="sm" className="flex-1" nativeButton={false} render={<a href={APK_URL} />}>
            <Download className="size-4" aria-hidden="true" />
            Get the app
          </Button>
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Join our Discord"
            nativeButton={false}
            render={<a href={DISCORD_URL} target="_blank" rel="noreferrer" />}
          >
            <MessageCircle className="size-4" />
          </Button>
        </div>
        <p className="text-center text-[11px] text-muted-foreground">
          <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
          {' · '}
          <Link href="/terms" className="hover:text-foreground">Terms</Link>
        </p>
      </div>
    </aside>
  )
}
