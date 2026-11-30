import type { ReactNode } from 'react'

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-bold tracking-wide">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {updated}. This is a draft: have it reviewed before you publish the app.</p>
      <div className="panel mt-6 space-y-6 p-6 text-sm leading-7 text-muted-foreground">{children}</div>
    </div>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-base font-bold text-foreground">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  )
}
