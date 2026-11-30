import type { Metadata } from 'next'
import { Palette } from 'lucide-react'
import { ComingSoon } from '@/components/coming-soon'

export const metadata: Metadata = { title: 'Creator | R4Vn Music' }

export default function CreatorPage() {
  return (
    <ComingSoon
      title="Creator"
      icon={Palette}
      subtitle="Publish your own themes, animations and tracks to the R4Vn community."
      features={[
        'Upload and sell themes in the R4Vn Store',
        'Earn RP when other listeners use your creations',
        'Share tracks you own the rights to',
        'Creator badge on your profile (Level 06)',
      ]}
    />
  )
}
