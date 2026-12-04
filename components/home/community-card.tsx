import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DISCORD_URL } from '@/lib/config'

export function CommunityCard() {
  return (
    <section
      aria-label="Community"
      className="panel relative isolate flex min-w-0 items-center justify-between gap-4 overflow-hidden p-6"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_0%_0%,rgb(45_212_232/0.22),transparent)]"
      />
      <div className="min-w-0">
        <h2 className="text-lg font-bold">Join the Community!</h2>
        <p className="mt-2 max-w-[15rem] text-sm leading-6 text-foreground/75">
          Share your creations, get rewards and be part of the R4Vn family.
        </p>
        <Button
          size="lg"
          className="mt-4"
          nativeButton={false}
          render={<a href={DISCORD_URL} target="_blank" rel="noreferrer" />}
        >
          Join Now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <MessageCircle className="size-14 shrink-0 fill-primary/25 text-primary sm:size-16" aria-hidden="true" />
    </section>
  )
}
