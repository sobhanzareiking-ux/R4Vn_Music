'use client'

import { Check, Download, Loader2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBuyItem } from '@/hooks/use-buy-item'
import type { StoreItem } from '@/data/store'
import { asset } from '@/lib/config'
import { formatNumber, pad2 } from '@/lib/rp'

export function StoreTile({ item }: { item: StoreItem }) {
  const { buy, buying, levelLocked, ownedItem } = useBuyItem(item)

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-background/40">
      <div className="relative aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(item.image)} alt={`${item.name} preview`} className="size-full object-cover" loading="lazy" />
        {levelLocked && (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/60 text-xs">
            <Lock className="size-5" aria-hidden="true" />
            Level {pad2(item.minLevel)}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1.5 p-2.5">
        <p className="truncate text-sm font-semibold">{item.name}</p>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-primary">{formatNumber(item.rpCost)} RP</p>
          <Button
            variant={ownedItem ? 'secondary' : 'ghost'}
            size="icon-sm"
            onClick={buy}
            disabled={buying || !!ownedItem}
            aria-label={ownedItem ? `${item.name} owned` : `Unlock ${item.name} for ${item.rpCost} RP`}
            className="border border-border"
          >
            {buying ? (
              <Loader2 className="size-4 animate-spin" />
            ) : ownedItem ? (
              <Check className="size-4 text-primary" />
            ) : (
              <Download className="size-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
