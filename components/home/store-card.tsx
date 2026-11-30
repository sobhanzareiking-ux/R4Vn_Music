'use client'

import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { SectionHeader } from '@/components/section-header'
import { StoreTile } from '@/components/store/store-tile'
import { STORE_ITEMS, STORE_TABS, type StoreKind } from '@/data/store'

export function StoreCard() {
  const [tab, setTab] = useState<StoreKind>('themes')
  const items = STORE_ITEMS.filter((i) => i.kind === tab).slice(0, 3)

  return (
    <section aria-label="R4Vn Store" className="panel p-5 lg:col-span-2 xl:col-span-1">
      <SectionHeader icon={ShoppingCart} title="R4Vn Store" href="/store/" />
      <div role="tablist" aria-label="Store categories" className="grid grid-cols-3 rounded-full border border-border bg-background/40 p-1">
        {STORE_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-2 py-1.5 text-xs font-medium transition-colors ${
              tab === t.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-4 grid grid-cols-3 gap-3">
        {items.map((item) => (
          <StoreTile key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
