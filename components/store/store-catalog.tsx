'use client'

import { useState } from 'react'
import { Gem } from 'lucide-react'
import { StoreTile } from '@/components/store/store-tile'
import { useAuth } from '@/components/providers/auth-provider'
import { STORE_ITEMS, STORE_TABS, type StoreKind } from '@/data/store'
import { formatNumber } from '@/lib/rp'

export function StoreCatalog() {
  const { user, profile } = useAuth()
  const [tab, setTab] = useState<StoreKind>('themes')
  const items = STORE_ITEMS.filter((i) => i.kind === tab)

  return (
    <>
      <p className="mb-4 text-xs text-muted-foreground">
        RP is an in-app reward point. It is not money or a cryptocurrency and cannot be bought, sold, transferred or withdrawn.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Store categories" className="flex max-w-full rounded-full bg-white/8 p-1">
          {STORE_TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`press h-9 rounded-full px-5 text-sm font-semibold ${
                tab === t.id ? 'bubble text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {user && profile && (
          <p className="flex h-9 items-center gap-2 rounded-full bg-white/8 px-4 text-sm font-semibold text-primary">
            <Gem className="size-4" aria-hidden="true" />
            {formatNumber(profile.rp)} RP available
          </p>
        )}
      </div>
      <div role="tabpanel" className="mt-6 grid min-w-0 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item) => (
          <StoreTile key={item.id} item={item} />
        ))}
      </div>
    </>
  )
}
