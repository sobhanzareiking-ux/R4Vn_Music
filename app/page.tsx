import { AiCreatorCard } from '@/components/home/ai-creator-card'
import { CommunityCard } from '@/components/home/community-card'
import { HeroBanner } from '@/components/home/hero-banner'
import { PopularTracks } from '@/components/home/popular-tracks'
import { ProfileCard } from '@/components/home/profile-card'
import { StoreCard } from '@/components/home/store-card'
import { TrendingThemes } from '@/components/home/trending-themes'

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-5">
      <div className="grid gap-5 xl:grid-cols-[1fr_21rem]">
        <HeroBanner />
        <ProfileCard />
      </div>
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <PopularTracks />
        <AiCreatorCard />
        <StoreCard />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_26rem]">
        <TrendingThemes />
        <CommunityCard />
      </div>
    </div>
  )
}
