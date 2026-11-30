import type { Metadata } from 'next'
import { Cpu } from 'lucide-react'
import { ComingSoon } from '@/components/coming-soon'

export const metadata: Metadata = { title: 'R4Vn AI | R4Vn Music' }

export default function AiPage() {
  return (
    <ComingSoon
      title="R4Vn AI Studio"
      icon={Cpu}
      subtitle="Describe a look and let AI build it for your player."
      features={[
        'Theme Maker: generate full color and artwork themes',
        'Animation Creator: design player animations',
        'Visualizer Builder: create audio-reactive visuals',
        'One tap to send your creation to the app',
      ]}
    />
  )
}
