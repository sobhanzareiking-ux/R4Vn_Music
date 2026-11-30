import { Suspense } from 'react'
import type { Metadata } from 'next'
import { MusicCatalog } from '@/components/music-catalog'
import { PageTitle } from '@/components/page-title'

export const metadata: Metadata = { title: 'Music | R4Vn Music' }

export default function MusicPage() {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle title="Music" subtitle="Preview a track, then send it to your app with one tap. It downloads automatically." />
      <Suspense fallback={null}>
        <MusicCatalog />
      </Suspense>
    </div>
  )
}
