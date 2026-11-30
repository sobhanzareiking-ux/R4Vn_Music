'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import type { StoreItem } from '@/data/store'
import { getDb } from '@/lib/firebase'
import { formatNumber, getLevel, LEVELS } from '@/lib/rp'
import { purchaseStoreItem } from '@/lib/sync'

export function useBuyItem(item: StoreItem) {
  const { user, profile, owned } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const [buying, setBuying] = useState(false)

  const userLevel = getLevel(profile?.totalEarned ?? 0).level
  const levelLocked = !!user && userLevel < item.minLevel
  const ownedItem = owned.find((o) => o.itemId === item.id)

  async function buy() {
    if (!user) return openAuthDialog()
    if (levelLocked) {
      toast.error(`Reach Level ${item.minLevel} (${LEVELS[item.minLevel - 1].name}) to unlock ${item.name}.`)
      return
    }
    const db = getDb()
    if (!db) return
    setBuying(true)
    try {
      const res = await purchaseStoreItem(db, user.uid, item)
      if (res.ok) {
        toast.success(res.already ? 'You already own this.' : `${item.name} unlocked! It will appear in your app.`)
      } else if (res.reason === 'rp') {
        toast.error(`You need ${formatNumber(res.need ?? 0)} more RP.`)
      } else {
        toast.error('Purchase failed. Try again.')
      }
    } catch {
      toast.error('Could not reach the server.')
    } finally {
      setBuying(false)
    }
  }

  return { buy, buying, levelLocked, ownedItem }
}
