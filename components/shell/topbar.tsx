'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { Bell, Check, Clock, LogOut, Search, Settings, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Logo } from '@/components/logo'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { getLevel, pad2 } from '@/lib/rp'

export function UserAvatar({ className = 'size-10' }: { className?: string }) {
  const { user } = useAuth()
  if (user?.photoURL) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.photoURL}
        alt=""
        referrerPolicy="no-referrer"
        className={`${className} rounded-full border-2 border-primary object-cover`}
      />
    )
  }
  return (
    <span
      className={`${className} flex items-center justify-center rounded-full border-2 border-primary bg-secondary text-sm font-bold`}
    >
      {(user?.displayName ?? 'R').slice(0, 1).toUpperCase()}
    </span>
  )
}

export function Topbar() {
  const router = useRouter()
  const { user, profile, loading, inbox, signOut } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const [query, setQuery] = useState('')
  const pending = inbox.filter((i) => i.status === 'pending')
  const recent = inbox.slice(0, 5)

  function onSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    router.push(q ? `/music/?q=${encodeURIComponent(q)}` : '/music/')
  }

  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 lg:flex-nowrap lg:px-8 lg:py-4">
        <Link href="/" className="lg:hidden" aria-label="R4Vn Music home">
          <Logo className="[&_svg]:size-8" />
        </Link>

        <form
          onSubmit={onSearch}
          role="search"
          className="order-last relative w-full lg:order-none lg:max-w-2xl lg:flex-1"
        >
          <Search
            className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for songs, themes, or creators..."
            aria-label="Search"
            className="h-11 w-full rounded-full border border-border bg-card/60 ps-12 pe-4 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </form>

        <div className="ms-auto flex items-center gap-3">
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon" aria-label="Notifications" className="relative size-10 rounded-full" />}
              >
                <Bell className="size-5" />
                {pending.length > 0 && (
                  <span className="absolute end-1.5 top-1.5 size-2.5 rounded-full bg-chart-2 ring-2 ring-background" />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuLabel>App delivery</DropdownMenuLabel>
                {recent.length === 0 ? (
                  <p className="px-2 py-3 text-sm text-muted-foreground">
                    Nothing sent yet. Send a track to your app from the Music page.
                  </p>
                ) : (
                  recent.map((i) => (
                    <div key={i.trackId} className="flex items-center gap-2 px-2 py-1.5 text-sm">
                      {i.status === 'delivered' ? (
                        <Check className="size-4 shrink-0 text-primary" aria-label="Delivered" />
                      ) : (
                        <Clock className="size-4 shrink-0 text-muted-foreground" aria-label="Waiting for app" />
                      )}
                      <span className="truncate">{i.title}</span>
                      <span className="ms-auto text-xs text-muted-foreground">
                        {i.status === 'delivered' ? 'In app' : 'Queued'}
                      </span>
                    </div>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {loading ? (
            <div className="size-10 animate-pulse rounded-full bg-muted" aria-hidden="true" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon" aria-label="Account" className="size-10 rounded-full p-0" />}
              >
                <UserAvatar />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuLabel className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">{user.displayName}</span>
                  <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
                  <span className="mt-1 text-xs text-primary">
                    Level {pad2(getLevel(profile?.totalEarned ?? 0).level)}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/profile/')}>
                  <User className="size-4" aria-hidden="true" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/settings/')}>
                  <Settings className="size-4" aria-hidden="true" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => signOut()}>
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={openAuthDialog} className="rounded-full px-5">
              Sign in
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
