'use client'

import { Check, Flame, Pause, Play, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { TrackCover } from '@/components/track-cover'
import { usePlayer } from '@/components/providers/player-provider'
import { useSendTrack } from '@/hooks/use-send-track'
import { CATALOG, type Track } from '@/data/catalog'

function PopularRow({ track }: { track: Track }) {
  const player = usePlayer()
  const { send, sending, inboxItem, levelLocked } = useSendTrack(track)
  const isPlaying = player.current.id === track.id && player.playing

  return (
    <li className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => player.play(track)}
        aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
        className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border"
      >
        <TrackCover track={track} playing={isPlaying} className="size-full" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{track.title}</p>
        <p className="truncate text-xs text-muted-foreground">{track.artist}</p>
      </div>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={send}
        disabled={sending || levelLocked}
        aria-label={inboxItem ? `Send ${track.title} to app again` : `Send ${track.title} to app`}
        title="Send to app"
      >
        {inboxItem?.status === 'delivered' ? <Check className="size-4 text-primary" /> : <Send className="size-4" />}
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full border-primary/60 text-primary"
        onClick={() => player.play(track)}
        aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
      >
        {isPlaying ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
      </Button>
    </li>
  )
}

export function PopularTracks() {
  return (
    <section aria-label="Popular tracks" className="panel p-5">
      <SectionHeader icon={Flame} title="Popular Tracks" href="/music/" />
      <ul className="flex flex-col gap-3.5">
        {CATALOG.slice(0, 4).map((t) => (
          <PopularRow key={t.id} track={t} />
        ))}
      </ul>
    </section>
  )
}
