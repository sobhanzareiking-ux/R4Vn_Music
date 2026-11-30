import type { Metadata } from 'next'
import { LegalPage, Section } from '@/components/legal'

export const metadata: Metadata = { title: 'Terms of Use | R4Vn Music' }

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="November 2026">
      <Section title="The service">
        <p>R4Vn Music is a music player app for Android and a companion website. The website lets you choose tracks, themes and app looks and sync them with your account.</p>
      </Section>
      <Section title="RP (R4Vn Points)">
        <p>RP is an in-app reward point earned by listening in the app. It is not money, not a cryptocurrency and not a security. It cannot be bought, sold, traded, transferred or withdrawn, and it has no cash value. We may change how RP is earned or spent, or reset balances that were obtained by cheating or abuse.</p>
      </Section>
      <Section title="Fair use">
        <p>Do not try to bypass limits, fake listening time, attack the service, or use it to share content you have no right to share. We may suspend accounts that do.</p>
      </Section>
      <Section title="Content">
        <p>Demo tracks on the site are examples for testing. Music you play from your own device stays yours and is not uploaded. Third-party names and brands belong to their owners; R4Vn Music is not affiliated with them.</p>
      </Section>
      <Section title="No warranty">
        <p>The service is provided as is, without guarantees of availability. To the extent the law allows, we are not liable for loss of RP, data or unlocked items.</p>
      </Section>
      <Section title="Account deletion and contact">
        <p>You can delete your account from Settings at any time. Contact: [put your support email here].</p>
      </Section>
    </LegalPage>
  )
}
