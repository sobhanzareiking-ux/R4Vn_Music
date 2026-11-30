import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DISCORD_URL } from '@/lib/config'

export function CommunityCard() {
  return (
    <section
      aria-label="Community"
      className="panel flex items-center justify-between gap-4 bg-gradient-to-br from-primary/35 via-card/70 to-card/70 p-6"
    >
      <div>
        <h2 className="text-lg font-bold">Join the Community!</h2>
        <p className="mt-2 max-w-[15rem] text-sm leading-6 text-foreground/75">
          Share your creations, get rewards and be part of the R4Vn family.
        </p>
        <Button
          size="lg"
          className="mt-4 gap-2 rounded-full"
          nativeButton={false}
          render={<a href={DISCORD_URL} target="_blank" rel="noreferrer" />}
        >
          Join Now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <MessageCircle className="size-16 shrink-0 fill-primary/30 text-primary sm:size-20" aria-hidden="true" />
    </section>
  )
}
