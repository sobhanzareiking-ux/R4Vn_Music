'use client'

import { Check, Clock, Heart, ListMusic, Package, Smartphone, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { TrackCover } from '@/components/track-cover'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { TRACKS_BY_ID } from '@/data/catalog'
import { getDb } from '@/lib/firebase'
import { formatNumber, getLevel, LEVELS, pad2 } from '@/lib/rp'
import { deletePlaylist, removeFromPlaylist, toggleFavorite } from '@/lib/sync'

function TrackRow({ id, onRemove, removeLabel }: { id: string; onRemove: () => void; removeLabel: string }) {
  const track = TRACKS_BY_ID[id]
  if (!track) return null
  return (
    <li className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-muted">
      <TrackCover track={track} className="size-9 shrink-0 rounded-md" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{track.title}</p>
        <p className="truncate text-xs text-muted-foreground">{track.artist}</p>
      </div>
      <Button variant="ghost" size="icon-xs" onClick={onRemove} aria-label={removeLabel}>
        <X className="size-3.5" />
      </Button>
    </li>
  )
}

export function ProfileLibrary() {
  const { user, profile, library, inbox, owned } = useAuth()
  const { openAuthDialog } = useAuthDialog()

  if (!user) {
    return (
      <div className="panel flex flex-col items-center gap-4 p-10 text-center">
        <p className="max-w-sm text-muted-foreground">
          Sign in with the same Google account as your app to see your library, RP and purchases here.
        </p>
        <Button size="lg" className="rounded-full px-8" onClick={openAuthDialog}>
          Sign in with Google
        </Button>
      </div>
    )
  }

  const db = getDb()
  const earned = profile?.totalEarned ?? 0
  const currentLevel = getLevel(earned).level
  const minutes = Math.floor((profile?.listenSeconds ?? 0) / 60)
  const pending = inbox.filter((i) => i.status === 'pending')
  const delivered = inbox.filter((i) => i.status === 'delivered')

  async function run(action: () => Promise<void>) {
    try {
      await action()
    } catch {
      toast.error('Could not save.')
    }
  }

  const stats = [
    { icon: Clock, label: 'Listening time', value: `${formatNumber(minutes)} min` },
    { icon: Smartphone, label: 'Queued for app', value: formatNumber(pending.length) },
    { icon: Check, label: 'Delivered to app', value: formatNumber(delivered.length) },
    { icon: Package, label: 'Store items owned', value: formatNumber(owned.length) },
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="panel p-5">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <s.icon className="size-4" aria-hidden="true" /> {s.label}
            </p>
            <p className="mt-2 font-display text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="panel p-5">
          <h2 className="flex items-center gap-2 font-bold">
            <Heart className="size-5 text-destructive" aria-hidden="true" /> Favorites
          </h2>
          {library.favorites.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Nothing here yet. Tap the heart on any track.</p>
          ) : (
            <ul className="mt-3 flex flex-col">
              {library.favorites.map((id) => (
                <TrackRow
                  key={id}
                  id={id}
                  removeLabel="Remove from favorites"
                  onRemove={() => db && run(() => toggleFavorite(db, user.uid, id, true))}
                />
              ))}
            </ul>
          )}
        </section>

        <section className="panel p-5">
          <h2 className="flex items-center gap-2 font-bold">
            <ListMusic className="size-5 text-primary" aria-hidden="true" /> Playlists
          </h2>
          {library.playlists.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              No playlists yet. Create one from any track menu (unlocks at Level 02).
            </p>
          ) : (
            <div className="mt-3 flex flex-col gap-4">
              {library.playlists.map((p) => (
                <div key={p.id}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold">
                      {p.name} <span className="font-normal text-muted-foreground">({p.trackIds.length})</span>
                    </h3>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Delete playlist ${p.name}`}
                      onClick={() => db && run(() => deletePlaylist(db, user.uid, p.id))}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                  <ul className="mt-1 flex flex-col">
                    {p.trackIds.map((id) => (
                      <TrackRow
                        key={id}
                        id={id}
                        removeLabel="Remove from playlist"
                        onRemove={() => db && run(() => removeFromPlaylist(db, user.uid, p.id, id))}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="panel p-5">
        <h2 className="font-bold">Levels and perks</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {LEVELS.map((l) => {
            const unlocked = currentLevel >= l.level
            return (
              <li
                key={l.level}
                className={`rounded-xl border p-4 ${unlocked ? 'border-primary/50 bg-primary/10' : 'border-border bg-background/30'}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">
                    Level {pad2(l.level)}: {l.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">{formatNumber(l.minEarned)} RP</span>
                </div>
                <ul className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
                  {l.perks.map((perk) => (
                    <li key={perk} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" aria-hidden="true" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
