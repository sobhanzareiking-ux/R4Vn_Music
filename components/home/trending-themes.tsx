import Link from 'next/link'
import { Star } from 'lucide-react'
import { SectionHeader } from '@/components/section-header'
import { STORE_ITEMS } from '@/data/store'
import { asset } from '@/lib/config'

export function TrendingThemes() {
  const themes = STORE_ITEMS.filter((i) => i.kind === 'themes')

  return (
    <section aria-label="Trending themes" className="panel p-5">
      <SectionHeader icon={Star} title="Trending Themes" href="/store/" />
      <ul className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
        {themes.map((t) => (
          <li key={t.id} className="w-36 shrink-0 snap-start sm:w-40">
            <Link
              href="/store/"
              className="group block overflow-hidden rounded-xl border border-border transition-colors hover:border-primary/70"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(t.image)}
                alt={`${t.name} theme`}
                loading="lazy"
                className="aspect-square size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="mt-2 truncate text-xs text-muted-foreground">{t.name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
