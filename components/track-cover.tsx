import { Music2 } from 'lucide-react'
import { EqBars } from '@/components/eq-bars'
import type { Track } from '@/data/catalog'
import { asset } from '@/lib/config'

export function TrackCover({
  track,
  playing = false,
  className = '',
}: {
  track: Track
  playing?: boolean
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, oklch(0.55 0.14 ${track.hue}), oklch(0.2 0.05 ${(track.hue + 30) % 360}))`,
      }}
    >
      {track.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(track.cover)} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <Music2 className="size-1/3 text-white/80" />
      )}
      {playing && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-white">
          <EqBars playing />
        </div>
      )}
    </div>
  )
}
