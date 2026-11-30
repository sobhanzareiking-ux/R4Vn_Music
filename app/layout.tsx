import type { Metadata, Viewport } from 'next'
import { Inter, Orbitron } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import { AuthProvider } from '@/components/providers/auth-provider'
import { AuthDialogProvider } from '@/components/providers/auth-dialog-provider'
import { PlayerProvider } from '@/components/providers/player-provider'
import { AppShell } from '@/components/shell/app-shell'
import { BASE_PATH } from '@/lib/config'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', display: 'swap' })

export const metadata: Metadata = {
  title: 'R4Vn Music | Your Music. Your Style.',
  description:
    'Pick tracks and themes on the web and R4Vn Music downloads them to your Android app automatically. Listen in the app to earn RP and unlock more.',
  icons: { icon: `${BASE_PATH}/icon.svg` },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0a18',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>
          <AuthDialogProvider>
            <PlayerProvider>
              <AppShell>{children}</AppShell>
            </PlayerProvider>
          </AuthDialogProvider>
        </AuthProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
