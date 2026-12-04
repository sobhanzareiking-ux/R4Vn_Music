import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SectionHeader({
  icon: Icon,
  title,
  href,
}: {
  icon: LucideIcon
  title: string
  href?: string
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="flex min-w-0 items-center gap-2.5 text-base font-bold">
        <Icon className="size-5 text-primary" aria-hidden="true" />
        {title}
      </h2>
      {href && (
        <Link href={href} className="press flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
          See All <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
