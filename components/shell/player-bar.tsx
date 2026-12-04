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
    <div className={`group relative rounded-full bg-white/15 ${className}`}>
      <div className="h-full rounded-full bg-gradient-to-r from-[#2dd4e8] to-[#3b9eff]" style={{ width: `${value * 100}%` }} />
      <span
        aria-hidden="true"
        className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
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
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem_+_max(0.5rem,env(safe-area-inset-bottom)))] z-30 px-3 lg:start-60 lg:bottom-0 lg:px-8 lg:pb-4">
      <div className="glass pointer-events-auto relative mx-auto grid max-w-[1500px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-3 shadow-[0_10px_36px_-8px_rgb(0_0_0/0.6)] sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:px-4">
        <div className="absolute inset-x-5 top-0">
          <Slider label="Seek" value={p.progress} onChange={p.seek} className="h-1" />
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <TrackCover track={p.current} playing={p.playing} className="size-12 shrink-0 rounded-xl" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{p.current.title}</p>
            <p className="truncate text-xs text-muted-foreground">{p.current.artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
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
          <Button onClick={p.toggle} aria-label={p.playing ? 'Pause' : 'Play'} size="icon-lg">
            <span key={p.playing ? 'pause' : 'play'} className="pop-in flex">
              {p.playing ? <Pause className="size-6 fill-current" /> : <Play className="size-6 fill-current" />}
            </span>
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
          <Volume2 className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Slider label="Volume" value={p.volume} onChange={p.setVolume} className="h-1.5 w-20 lg:w-28" />
          <Button variant="ghost" size="icon" aria-label="Browse tracks" nativeButton={false} render={<Link href="/music/" />}>
            <ListMusic className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
