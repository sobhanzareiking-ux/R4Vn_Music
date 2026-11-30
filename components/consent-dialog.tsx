'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAuth } from '@/components/providers/auth-provider'
import { WELCOME_BONUS_RP } from '@/lib/config'

export function ConsentDialog() {
  const { needsConsent, acceptConsent, declineConsent } = useAuth()
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)

  async function accept() {
    setBusy(true)
    try {
      await acceptConsent()
      toast.success(`Welcome! ${WELCOME_BONUS_RP} RP added to your account.`)
    } catch {
      toast.error('Could not create your account. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog open={needsConsent} onOpenChange={(o) => { if (!o) declineConsent() }}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Before we create your account</DialogTitle>
          <DialogDescription>
            We store your Google name, email and photo, your total listening time, your RP, your favorites
            and playlists, and the style you choose. We never sell your data. You can delete everything at
            any time from Settings.
          </DialogDescription>
        </DialogHeader>
        <label className="flex items-start gap-3 text-sm leading-6">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-1 size-4 accent-[var(--primary)]"
          />
          <span>
            I have read and accept the{' '}
            <Link href="/privacy" target="_blank" className="text-primary underline">Privacy Policy</Link> and the{' '}
            <Link href="/terms" target="_blank" className="text-primary underline">Terms of Use</Link>.
          </span>
        </label>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => declineConsent()} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={accept} disabled={!agree || busy}>
            {busy && <Loader2 className="size-4 animate-spin" />}
            Create account
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
