'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Download, LogOut, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { UserAvatar } from '@/components/shell/topbar'
import { APK_URL } from '@/lib/config'

export function SettingsPanel() {
  const { user, configured, signOut, deleteAccount } = useAuth()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    try {
      await deleteAccount()
      setConfirmOpen(false)
      toast.success('Your account and data were deleted.')
    } catch (e) {
      const code = (e as { code?: string }).code
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        toast.error('Could not delete the account. Please try again.')
      }
    } finally {
      setDeleting(false)
    }
  }
  const { openAuthDialog } = useAuthDialog()

  return (
    <div className="grid max-w-3xl gap-5">
      <section className="panel p-6">
        <h2 className="font-bold">Account</h2>
        {user ? (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <UserAvatar className="size-14" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{user.displayName}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="secondary" className="gap-2" onClick={() => signOut()}>
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </Button>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">You are browsing as a guest.</p>
            <Button className="rounded-full" onClick={openAuthDialog}>
              Sign in with Google
            </Button>
          </div>
        )}
      </section>

      <section className="panel p-6">
        <h2 className="font-bold">Sync status</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          {configured
            ? 'Cloud sync is active. Sign in with the same Google account in the app to share library, RP and purchases.'
            : 'Cloud sync is not configured yet. Add your Firebase keys to enable sign-in and sync (see SETUP.md).'}
        </p>
      </section>

      <section className="panel flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="font-bold">Android app</h2>
          <p className="mt-1 text-sm text-muted-foreground">Install R4Vn Music to receive tracks and themes automatically.</p>
        </div>
        <Button className="gap-2 rounded-full" nativeButton={false} render={<a href={APK_URL} />}>
          <Download className="size-4" aria-hidden="true" />
          Download APK
        </Button>
      </section>

      <section className="panel p-6">
        <h2 className="font-bold">About RP</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          RP is an in-app reward point earned by listening. It is not money or a cryptocurrency and cannot be bought, sold, transferred or withdrawn.
        </p>
        <p className="mt-3 text-sm">
          <Link href="/privacy" className="text-primary underline">Privacy Policy</Link>
          {' · '}
          <Link href="/terms" className="text-primary underline">Terms of Use</Link>
        </p>
      </section>

      {user && (
        <section className="panel flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="font-bold">Delete my account and data</h2>
            <p className="mt-1 text-sm text-muted-foreground">Removes your profile, RP, library, purchases and settings. This cannot be undone.</p>
          </div>
          <Button variant="destructive" className="gap-2" onClick={() => setConfirmOpen(true)}>
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
        </section>
      )}

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete your account?</DialogTitle>
            <DialogDescription>
              Google will ask you to confirm it is you. Then everything we hold about you is deleted for good.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirmOpen(false)} disabled={deleting}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>Delete everything</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
