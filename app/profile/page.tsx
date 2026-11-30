import type { Metadata } from 'next'
import { PageTitle } from '@/components/page-title'
import { ProfileCard } from '@/components/home/profile-card'
import { ProfileLibrary } from '@/components/profile/profile-library'

export const metadata: Metadata = { title: 'Profile | R4Vn Music' }

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle title="Profile" subtitle="Everything you change here is mirrored in your app, and the other way around." />
      <div className="flex flex-col gap-5">
        <div className="max-w-md">
          <ProfileCard />
        </div>
        <ProfileLibrary />
      </div>
    </div>
  )
}
