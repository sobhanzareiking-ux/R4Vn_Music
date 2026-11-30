import type { Metadata } from 'next'
import { PageTitle } from '@/components/page-title'
import { SettingsPanel } from '@/components/settings-panel'

export const metadata: Metadata = { title: 'Settings | R4Vn Music' }

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle title="Settings" />
      <SettingsPanel />
    </div>
  )
}
