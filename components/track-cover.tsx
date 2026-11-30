import { Music2 } from 'lucide-react'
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
        background: `linear-gradient(135deg, oklch(0.5 0.22 ${track.hue}), oklch(0.2 0.08 ${(track.hue + 40) % 360}))`,
      }}
    >
      {track.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(track.cover)} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <Music2 className="size-1/3 text-white/80" />
      )}
      {playing && (
        <div className="absolute inset-0 flex items-end justify-center gap-0.5 bg-black/45 pb-[22%]">
          {[0, 0.2, 0.4, 0.1].map((d, i) => (
            <span
              key={i}
              className="animate-eq h-1/3 w-[10%] rounded-full bg-white"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
