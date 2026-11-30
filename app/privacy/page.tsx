import type { Metadata } from 'next'
import { LegalPage, Section } from '@/components/legal'

export const metadata: Metadata = { title: 'Privacy Policy | R4Vn Music' }

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026">
      <Section title="What we collect">
        <p>When you sign in with Google and accept this policy, we store: your Google name, email address and profile photo; your total listening time and RP balance; your favorites and playlists (track ids and playlist names); the tracks and items you unlocked; and the app style and icon you chose.</p>
        <p>We do not read, upload or store the music files on your phone. We do not collect your contacts, location or microphone.</p>
      </Section>
      <Section title="Why we collect it">
        <p>Only to run the service: to sign you in, keep the web and the app in sync, count RP, and deliver the tracks and themes you pick to your app.</p>
      </Section>
      <Section title="Where it is stored">
        <p>Your data is stored with Google Firebase (Authentication and Cloud Firestore) under the project of this service. Google acts as our processor.</p>
      </Section>
      <Section title="What we never do">
        <p>We do not sell your data and we do not show you ads based on it.</p>
      </Section>
      <Section title="Your control">
        <p>You can delete your account and every document we hold about you at any time from Settings, using &quot;Delete my account and data&quot;. This cannot be undone. You can also ask us to delete it by writing to the contact address below.</p>
      </Section>
      <Section title="Children">
        <p>The service is not meant for children under 13 (or the minimum age in your country).</p>
      </Section>
      <Section title="Changes and contact">
        <p>If this policy changes we will update the date above. Contact: [put your support email here].</p>
      </Section>
    </LegalPage>
  )
}
