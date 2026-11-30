const HEIGHTS = Array.from({ length: 96 }, (_, i) => {
  const wave = Math.sin(i * 0.35) * 0.5 + Math.sin(i * 0.9) * 0.3 + Math.sin(i * 0.13) * 0.4
  return 18 + Math.round(Math.abs(wave) * 70)
})

export function Waveform({
  playing = false,
  count = 96,
  className = '',
}: {
  playing?: boolean
  count?: number
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-end gap-[3px] ${playing ? '' : 'paused'} ${className}`}
    >
      {HEIGHTS.slice(0, count).map((h, i) => (
        <span
          key={i}
          className="animate-eq w-[3px] flex-1 rounded-full bg-primary/80"
          style={{
            height: `${h}%`,
            animationDelay: `${(i % 12) * 0.09}s`,
            animationDuration: `${0.9 + (i % 5) * 0.2}s`,
          }}
        />
      ))}
    </div>
  )
}
