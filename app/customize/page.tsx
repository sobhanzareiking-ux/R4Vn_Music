import type { Metadata } from 'next'
import { PageTitle } from '@/components/page-title'
import { CustomizePanel } from '@/components/customize/customize-panel'

export const metadata: Metadata = { title: 'Customize | R4Vn Music' }

export default function CustomizePage() {
  return (
    <div className="mx-auto max-w-[1100px]">
      <PageTitle title="Customize" subtitle="Pick the look and the icon of your app. Save, and the app applies it the next time it opens with the same Google account." />
      <CustomizePanel />
    </div>
  )
}
