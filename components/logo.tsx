import { asset } from '@/lib/config'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/icon.png')} alt="" width={40} height={40} className="size-10 shrink-0 rounded-[22%]" />
      <span className="leading-none">
        <span className="block text-xl font-bold">R4Vn</span>
        <span className="block text-sm font-medium tracking-[0.2em] text-muted-foreground">Music</span>
      </span>
    </span>
  )
}
