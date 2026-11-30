'use client'

import Link from 'next/link'
import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Waveform } from '@/components/waveform'
import { usePlayer } from '@/components/providers/player-provider'
import { asset } from '@/lib/config'

export function HeroBanner() {
  const { current, playing, play } = usePlayer()

  return (
    <section
      aria-labelledby="hero-title"
      className="panel relative isolate flex min-h-[22rem] flex-col justify-center overflow-hidden p-6 sm:p-10"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset('/images/hero.png')}
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover object-right"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/70 to-transparent" />

      <div className="animate-rise max-w-md">
        <h1 id="hero-title" className="font-display text-4xl font-bold tracking-wide sm:text-5xl">
          R4Vn <span className="text-primary">Music</span>
        </h1>
        <p className="font-display mt-2 text-lg tracking-wide text-primary sm:text-xl">Your Music. Your Style.</p>
        <p className="mt-4 max-w-sm text-pretty leading-7 text-foreground/80">
          Listen to the best tracks, customize your player, and explore endless possibilities with R4Vn.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button size="lg" className="h-11 gap-2 rounded-full px-6" onClick={() => play(current)}>
            {playing ? 'Now Playing' : 'Start Listening'}
            <Play className="size-4 fill-current" aria-hidden="true" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 rounded-full px-6"
            nativeButton={false}
            render={<Link href="/store/" />}
          >
            Explore Store
          </Button>
        </div>
      </div>

      <Waveform playing={playing} className="absolute inset-x-0 bottom-0 -z-10 h-16 px-4 opacity-70" />
    </section>
  )
}
