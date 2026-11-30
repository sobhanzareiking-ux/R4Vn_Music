'use client'

import { ListMusic, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TrackCover } from '@/components/track-cover'
import { usePlayer } from '@/components/providers/player-provider'
import Link from 'next/link'

function Slider({
  label,
  value,
  onChange,
  className = '',
}: {
  label: string
  value: number
  onChange: (v: number) => void
  className?: string
}) {
  return (
    <div className={`group relative rounded-full bg-muted ${className}`}>
      <div className="h-full rounded-full bg-primary" style={{ width: `${value * 100}%` }} />
      <span
        aria-hidden="true"
        className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"
        style={{ left: `${value * 100}%` }}
      />
      <input
        type="range"
        min={0}
        max={1000}
        value={Math.round(value * 1000)}
        onChange={(e) => onChange(Number(e.target.value) / 1000)}
        aria-label={label}
        className="absolute -inset-y-2 inset-x-0 h-auto w-full cursor-pointer opacity-0"
      />
    </div>
  )
}

export function PlayerBar() {
  const p = usePlayer()

  return (
    <div className="fixed inset-x-0 bottom-16 z-30 px-3 pb-2 lg:bottom-0 lg:start-60 lg:px-8 lg:pb-4">
      <div className="panel relative grid grid-cols-[1fr_auto] items-center gap-3 border-primary/50 bg-card/95 px-3 py-2.5 sm:grid-cols-[1fr_auto_1fr] sm:px-4">
        <div className="absolute inset-x-4 -top-px">
          <Slider label="Seek" value={p.progress} onChange={p.seek} className="h-1" />
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <TrackCover track={p.current} className="size-11 shrink-0 rounded-lg border border-primary/40" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{p.current.title}</p>
            <p className="truncate text-xs text-muted-foreground">{p.current.artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={p.toggleShuffle}
            aria-pressed={p.shuffle}
            aria-label="Shuffle"
            className={`hidden sm:inline-flex ${p.shuffle ? 'text-primary' : ''}`}
          >
            <Shuffle className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={p.prev} aria-label="Previous track" className="hidden sm:inline-flex">
            <SkipBack className="size-5 fill-current" />
          </Button>
          <Button
            onClick={p.toggle}
            aria-label={p.playing ? 'Pause' : 'Play'}
            className={`size-11 rounded-full ${p.playing ? 'animate-glow-pulse' : ''}`}
            size="icon"
          >
            {p.playing ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={p.next} aria-label="Next track">
            <SkipForward className="size-5 fill-current" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={p.toggleRepeat}
            aria-pressed={p.repeat}
            aria-label="Repeat"
            className={`hidden sm:inline-flex ${p.repeat ? 'text-primary' : ''}`}
          >
            <Repeat className="size-4" />
          </Button>
        </div>

        <div className="hidden items-center justify-end gap-3 sm:flex">
          <Volume2 className="size-5 text-muted-foreground" aria-hidden="true" />
          <Slider label="Volume" value={p.volume} onChange={p.setVolume} className="h-1.5 w-24 lg:w-32" />
          <Button variant="ghost" size="icon" aria-label="Browse tracks" nativeButton={false} render={<Link href="/music/" />}>
            <ListMusic className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
