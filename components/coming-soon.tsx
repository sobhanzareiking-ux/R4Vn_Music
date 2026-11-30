import type { LucideIcon } from 'lucide-react'
import { PageTitle } from '@/components/page-title'

export function ComingSoon({
  title,
  subtitle,
  icon: Icon,
  features,
}: {
  title: string
  subtitle: string
  icon: LucideIcon
  features: string[]
}) {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle title={title} subtitle={subtitle} />
      <div className="panel flex flex-col items-start gap-6 p-8">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
          <Icon className="size-7" aria-hidden="true" />
        </span>
        <p className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Coming soon
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex gap-3 text-sm text-muted-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
