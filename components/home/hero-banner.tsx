'use client'

import Link from 'next/link'
import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EqBars } from '@/components/eq-bars'
import { usePlayer } from '@/components/providers/player-provider'

export function HeroBanner() {
  const { current, playing, play } = usePlayer()

  return (
    <section
      aria-labelledby="hero-title"
      className="panel relative isolate flex min-h-[18rem] min-w-0 flex-col justify-center overflow-hidden p-6 sm:min-h-[22rem] sm:p-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(45_212_232/0.28),transparent),radial-gradient(60%_80%_at_80%_100%,rgb(59_158_255/0.22),transparent)]"
      />
      <div className="max-w-md">
        <h1 id="hero-title" className="text-4xl font-bold sm:text-5xl">
          R4Vn <span className="bg-gradient-to-r from-[#2dd4e8] to-[#3b9eff] bg-clip-text text-transparent">Music</span>
        </h1>
        <p className="mt-2 text-lg font-semibold text-primary sm:text-xl">Your Music. Your Style.</p>
        <p className="mt-4 max-w-sm text-pretty leading-7 text-foreground/80">
          Listen to the best tracks, customize your player, and explore endless possibilities with R4Vn.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button size="lg" onClick={() => play(current)}>
            {playing ? <EqBars playing /> : <Play className="size-4 fill-current" aria-hidden="true" />}
            {playing ? 'Now Playing' : 'Start Listening'}
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/store/" />}>
            Explore Store
          </Button>
        </div>
      </div>
    </section>
  )
}
