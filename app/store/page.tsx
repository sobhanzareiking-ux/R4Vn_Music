import type { Metadata } from 'next'
import { PageTitle } from '@/components/page-title'
import { StoreCatalog } from '@/components/store/store-catalog'

export const metadata: Metadata = { title: 'Store | R4Vn Music' }

export default function StorePage() {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle
        title="R4Vn Store"
        subtitle="Spend the RP you earn by listening to unlock themes, animations and visualizers. Unlocked items appear in your app automatically."
      />
      <StoreCatalog />
    </div>
  )
}
