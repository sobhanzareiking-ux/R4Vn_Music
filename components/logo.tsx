export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-9 drop-shadow-[0_0_10px_var(--primary)]" aria-hidden="true">
        <path
          d="M16 1C17 10 22 15 31 16C22 17 17 22 16 31C15 22 10 17 1 16C10 15 15 10 16 1Z"
          fill="var(--violet)"
        />
      </svg>
      <span className="font-display leading-none">
        <span className="block text-xl font-bold tracking-wide">R4Vn</span>
        <span className="block text-sm font-medium tracking-[0.25em] text-muted-foreground">Music</span>
      </span>
    </span>
  )
}
