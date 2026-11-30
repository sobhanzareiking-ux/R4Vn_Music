'use client'

import Link from 'next/link'
import { Gem, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { UserAvatar } from '@/components/shell/topbar'
import { formatNumber, getLevel, getNextLevel, levelProgress, pad2 } from '@/lib/rp'

export function ProfileCard() {
  const { user, profile, loading } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const earned = profile?.totalEarned ?? 0
  const next = getNextLevel(earned)

  return (
    <section aria-label="Your profile" className="panel flex flex-col justify-between gap-5 p-6">
      <div className="flex items-center gap-4">
        <UserAvatar className="size-20" />
        <div className="min-w-0">
          <p className="truncate font-display text-xl font-bold">{user?.displayName ?? 'Guest'}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            Level {pad2(getLevel(earned).level)}
            <Gem className="size-4 fill-primary/40 text-primary" aria-hidden="true" />
          </p>
        </div>
      </div>

      {user && profile ? (
        <div>
          <div
            role="progressbar"
            aria-label="Progress to next level"
            aria-valuenow={Math.round(levelProgress(earned))}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 overflow-hidden rounded-full bg-muted"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${levelProgress(earned)}%` }} />
          </div>
          <p className="mt-2 text-center text-sm text-primary">
            {next ? `${formatNumber(earned)} / ${formatNumber(next.minEarned)} RP` : `${formatNumber(earned)} RP, max level`}
          </p>
        </div>
      ) : (
        <p className="text-sm leading-6 text-muted-foreground">
          {loading ? 'Loading...' : 'Sign in with the same Google account as your app to sync RP, library and purchases.'}
        </p>
      )}

      {user ? (
        <Link
          href="/profile/"
          className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 text-sm text-muted-foreground transition-colors hover:border-primary/50"
        >
          <Star className="size-6 shrink-0 fill-primary text-primary" aria-hidden="true" />
          Keep listening to unlock more customization options!
        </Link>
      ) : (
        <Button className="w-full rounded-full" size="lg" onClick={openAuthDialog} disabled={loading}>
          Sign in with Google
        </Button>
      )}
    </section>
  )
}
