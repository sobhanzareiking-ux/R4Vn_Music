/** The app's 3-bar equalizer. Moves only while `playing`. */
export function EqBars({ playing = false, className = '' }: { playing?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`eq-bars ${playing ? 'on' : ''} ${className}`}>
      <span />
      <span />
      <span />
    </span>
  )
}
