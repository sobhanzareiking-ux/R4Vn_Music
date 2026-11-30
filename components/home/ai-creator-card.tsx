import Link from 'next/link'
import { ArrowRight, Film, Palette, Sparkles, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { asset } from '@/lib/config'

const TOOLS = [
  { label: 'Theme Maker', icon: Palette },
  { label: 'Animation Creator', icon: Film },
  { label: 'Visualizer Builder', icon: SlidersHorizontal },
]

export function AiCreatorCard() {
  return (
    <section aria-label="R4Vn AI Creator" className="panel relative isolate flex flex-col gap-4 overflow-hidden p-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset('/images/ai-chip.png')}
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover object-right opacity-80"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-card via-card/80 to-transparent" />

      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-base font-bold">
          <Sparkles className="size-5 text-primary" aria-hidden="true" />
          R4Vn AI Creator
        </h2>
        <span className="rounded-full border border-primary/40 bg-primary/15 px-2.5 py-1 text-[11px] font-medium text-primary">
          Free &bull; Unlimited
        </span>
      </div>
      <p className="max-w-[16rem] text-sm leading-6 text-foreground/80">
        Create your own themes, animations, and visualizers with the power of AI.
      </p>
      <Button className="w-fit gap-2 rounded-full" size="lg" nativeButton={false} render={<Link href="/ai/" />}>
        Open AI Studio
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
      <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs text-muted-foreground">
        {TOOLS.map((t) => (
          <li key={t.label} className="flex items-center gap-1.5">
            <t.icon className="size-4 text-primary" aria-hidden="true" />
            {t.label}
          </li>
        ))}
      </ul>
    </section>
  )
}
