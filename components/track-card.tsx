'use client'

import { useState } from 'react'
import {
  Check,
  Download,
  EllipsisVertical,
  Heart,
  ListPlus,
  Lock,
  Pause,
  Play,
  Plus,
  Send,
  Smartphone,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { TrackCover } from '@/components/track-cover'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { usePlayer } from '@/components/providers/player-provider'
import { useSendTrack } from '@/hooks/use-send-track'
import type { Track } from '@/data/catalog'
import { getDb } from '@/lib/firebase'
import { openInApp } from '@/lib/deeplink'
import { formatNumber, getLevel } from '@/lib/rp'
import { addToPlaylist, createPlaylist, toggleFavorite } from '@/lib/sync'

export function TrackCard({ track }: { track: Track }) {
  const { user, profile, library } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const player = usePlayer()
  const { send, sending, levelLocked, inboxItem } = useSendTrack(track)
  const [newListOpen, setNewListOpen] = useState(false)
  const [newListName, setNewListName] = useState('')

  const isPlaying = player.current.id === track.id && player.playing
  const isFree = track.rpCost === 0
  const isFavorite = library.favorites.includes(track.id)
  const canManagePlaylists = !!user && getLevel(profile?.totalEarned ?? 0).level >= 2

  async function handleFavorite() {
    const db = getDb()
    if (!user || !db) return openAuthDialog()
    try {
      await toggleFavorite(db, user.uid, track.id, isFavorite)
    } catch {
      toast.error('Could not save.')
    }
  }

  async function handleAddToPlaylist(playlistId: string) {
    const db = getDb()
    if (!user || !db) return
    try {
      await addToPlaylist(db, user.uid, playlistId, track.id)
      toast.success('Added to playlist.')
    } catch {
      toast.error('Could not save.')
    }
  }

  async function handleCreatePlaylist(e: React.FormEvent) {
    e.preventDefault()
    const db = getDb()
    const name = newListName.trim()
    if (!user || !db || !name) return
    try {
      await createPlaylist(db, user.uid, name, track.id)
      toast.success(`Playlist "${name}" created.`)
      setNewListName('')
      setNewListOpen(false)
    } catch {
      toast.error('Could not save.')
    }
  }

  return (
    <article className="panel group flex flex-col gap-4 p-4 transition-colors hover:border-primary/60">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => player.play(track)}
          aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          className="relative size-20 shrink-0 overflow-hidden rounded-xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <TrackCover track={track} playing={isPlaying} className="size-full" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            {isPlaying ? (
              <Pause className="size-7 fill-white text-white" />
            ) : (
              <Play className="size-7 fill-white text-white" />
            )}
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{track.title}</h3>
          <p className="truncate text-sm text-muted-foreground">{track.artist}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-secondary px-2 py-0.5">{track.genre}</span>
            <span
              className={`rounded-full px-2 py-0.5 ${
                isFree ? 'bg-primary/20 text-primary' : 'bg-chart-4/15 text-chart-4'
              }`}
            >
              {isFree ? 'Free' : `${formatNumber(track.rpCost)} RP`}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1 self-start">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleFavorite}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`size-4 ${isFavorite ? 'fill-destructive text-destructive' : ''}`} />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`More options for ${track.title}`} />}>
              <EllipsisVertical className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {isFree && (
                <>
                  <DropdownMenuItem onClick={() => openInApp(track)}>
                    <Smartphone className="size-4" aria-hidden="true" />
                    Open directly in app
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<a href={track.url} download target="_blank" rel="noreferrer" />}>
                    <Download className="size-4" aria-hidden="true" />
                    Download file
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuLabel>Playlists</DropdownMenuLabel>
              {!user ? (
                <DropdownMenuItem onClick={openAuthDialog}>
                  <ListPlus className="size-4" aria-hidden="true" />
                  Sign in to use playlists
                </DropdownMenuItem>
              ) : !canManagePlaylists ? (
                <DropdownMenuItem disabled>
                  <Lock className="size-4" aria-hidden="true" />
                  Unlocks at Level 02
                </DropdownMenuItem>
              ) : (
                <>
                  {library.playlists.map((p) => (
                    <DropdownMenuItem key={p.id} onClick={() => handleAddToPlaylist(p.id)}>
                      <ListPlus className="size-4" aria-hidden="true" />
                      <span className="truncate">{p.name}</span>
                      {p.trackIds.includes(track.id) && <Check className="ms-auto size-4 text-primary" />}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuItem onClick={() => setNewListOpen(true)}>
                    <Plus className="size-4" aria-hidden="true" />
                    New playlist
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Button
        onClick={send}
        disabled={sending}
        variant={levelLocked || inboxItem?.status === 'delivered' ? 'secondary' : 'default'}
        className="h-10 w-full gap-2"
      >
        {levelLocked ? (
          <>
            <Lock className="size-4" aria-hidden="true" />
            Requires Level {String(track.minLevel).padStart(2, '0')}
          </>
        ) : inboxItem?.status === 'delivered' ? (
          <>
            <Check className="size-4" aria-hidden="true" />
            In your app (send again)
          </>
        ) : inboxItem ? (
          <>
            <Send className="size-4" aria-hidden="true" />
            Queued for app (send again)
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            Send to app
          </>
        )}
      </Button>

      <Dialog open={newListOpen} onOpenChange={setNewListOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>New playlist</DialogTitle>
            <DialogDescription>&quot;{track.title}&quot; will be added to it.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreatePlaylist} className="flex gap-2">
            <Input
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="Playlist name"
              aria-label="Playlist name"
              maxLength={40}
              autoFocus
            />
            <Button type="submit" disabled={!newListName.trim()}>
              Create
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </article>
  )
}
