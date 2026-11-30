'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import type { Track } from '@/data/catalog'
import { getDb } from '@/lib/firebase'
import { formatNumber, getLevel, LEVELS } from '@/lib/rp'
import { sendTrackToApp } from '@/lib/sync'

export function useSendTrack(track: Track) {
  const { user, profile, inbox } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const [sending, setSending] = useState(false)

  const userLevel = getLevel(profile?.totalEarned ?? 0).level
  const levelLocked = !!user && userLevel < track.minLevel
  const inboxItem = inbox.find((i) => i.trackId === track.id)

  async function send() {
    if (!user) return openAuthDialog()
    if (levelLocked) {
      toast.error(`Reach Level ${track.minLevel} (${LEVELS[track.minLevel - 1].name}) to unlock this track.`)
      return
    }
    const db = getDb()
    if (!db) return
    setSending(true)
    try {
      const res = await sendTrackToApp(db, user.uid, track)
      if (res.ok) {
        toast.success(
          res.resent
            ? 'Sent to your app again.'
            : res.charged > 0
              ? `Sent! ${formatNumber(res.charged)} RP spent.`
              : 'Sent! Your app will download it shortly.',
        )
      } else if (res.reason === 'rp') {
        toast.error(`You need ${formatNumber(res.need ?? 0)} more RP. Keep listening in the app!`)
      } else {
        toast.error('Could not send the track. Try again.')
      }
    } catch {
      toast.error('Could not reach the server.')
    } finally {
      setSending(false)
    }
  }

  return { send, sending, levelLocked, inboxItem }
}
