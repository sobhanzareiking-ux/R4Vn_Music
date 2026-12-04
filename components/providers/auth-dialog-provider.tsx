'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { Loader2, TriangleAlert } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ConsentDialog } from '@/components/consent-dialog'
import { useAuth } from '@/components/providers/auth-provider'
import { WELCOME_BONUS_RP } from '@/lib/config'
import { formatNumber } from '@/lib/rp'

const AuthDialogContext = createContext<{ openAuthDialog: () => void } | null>(null)

export function useAuthDialog() {
  const ctx = useContext(AuthDialogContext)
  if (!ctx) throw new Error('useAuthDialog must be used inside AuthDialogProvider')
  return ctx
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.5 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  )
}

export function AuthDialogProvider({ children }: { children: ReactNode }) {
  const { configured, signIn } = useAuth()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  const openAuthDialog = useCallback(() => setOpen(true), [])

  async function handleSignIn() {
    setBusy(true)
    try {
      await signIn()
      setOpen(false)
      toast.success('Signed in. Use the same Google account in the app to sync.')
    } catch (e) {
      const code = (e as { code?: string }).code
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
                toast.error('Sign-in failed: ' + String(code ?? e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthDialogContext.Provider value={{ openAuthDialog }}>
      {children}
      <ConsentDialog />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="pe-8">
            <DialogTitle>Sign in to R4Vn Music</DialogTitle>
            <DialogDescription>
              Use the same Google account as in the app so your tracks, favorites, playlists and RP stay
              identical on the web and on your phone.
            </DialogDescription>
          </DialogHeader>

          {configured ? (
            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                variant="secondary"
                className="h-11 gap-2 text-base"
                onClick={handleSignIn}
                disabled={busy}
              >
                {busy ? <Loader2 className="size-5 animate-spin" /> : <GoogleIcon />}
                Continue with Google
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Welcome gift: {formatNumber(WELCOME_BONUS_RP)} RP for new users
              </p>
            </div>
          ) : (
            <div className="flex gap-3 rounded-lg border border-chart-4/40 bg-chart-4/10 p-4 text-sm leading-7">
              <TriangleAlert className="mt-1 size-5 shrink-0 text-chart-4" aria-hidden="true" />
              <div>
                <p className="font-medium">Google sign-in is not set up yet</p>
                <p className="text-muted-foreground">
                  Create a free Firebase project and add its keys to enable sign-in and sync. The full
                  guide is in SETUP.md.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AuthDialogContext.Provider>
  )
}
