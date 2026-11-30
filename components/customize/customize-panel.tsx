'use client'

import { useEffect, useState } from 'react'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { Smartphone } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/providers/auth-provider'
import { useAuthDialog } from '@/components/providers/auth-dialog-provider'
import { getDb } from '@/lib/firebase'
import { openApply } from '@/lib/deeplink'

const STYLES = [
  { id: 'classic', name: 'Classic', note: 'The original colorful look.' },
  { id: 'dark', name: 'Dark', note: 'Calm gray-black with soft motion.' },
  { id: 'vetro', name: 'Vetro', note: 'Matte black, warm accent, cover-color glow and liquid glass.' },
  { id: 'streaming', name: 'Streaming', note: 'A familiar streaming-app layout with chips, tiles and shelves.' },
] as const

const ICONS = [
  { id: 'classic', name: 'Classic', a: '#6d5df6', b: '#2b1f6b' },
  { id: 'hiphop', name: 'Hip-Hop', a: '#f5a524', b: '#5a3300' },
  { id: 'rock', name: 'Rock', a: '#e5484d', b: '#4a0f12' },
  { id: 'metal', name: 'Metal', a: '#9aa0a6', b: '#1a1c1f' },
  { id: 'pop', name: 'Pop', a: '#ff6bb5', b: '#6a1b4d' },
  { id: 'electronic', name: 'Electronic', a: '#22d3ee', b: '#083344' },
  { id: 'jazz', name: 'Jazz', a: '#d4a85a', b: '#14213d' },
  { id: 'classical', name: 'Classical', a: '#e9e2d0', b: '#5b4a2e' },
  { id: 'lofi', name: 'Lo-fi', a: '#a78bfa', b: '#2e1a47' },
  { id: 'rnb', name: 'R&B', a: '#c2410c', b: '#3b0a1d' },
  { id: 'persian', name: 'Persian', a: '#14b8a6', b: '#0c3b3a' },
] as const

type StyleId = (typeof STYLES)[number]['id']

interface Tune {
  motion: number
  fade: number
  wave: number
  tint: number
  glass: number
  grain: boolean
  liquid: boolean
}

const MOTION = ['Off', 'Calm', 'Smooth', 'Original']

const DEFAULTS: Record<StyleId, Tune> = {
  classic: { motion: 3, fade: 1, wave: 0, tint: 1, glass: 0.4, grain: true, liquid: false },
  dark: { motion: 1, fade: 1, wave: 0, tint: 1, glass: 0.4, grain: true, liquid: false },
  vetro: { motion: 2, fade: 0.5, wave: 0.35, tint: 1, glass: 0.4, grain: true, liquid: true },
  streaming: { motion: 2, fade: 1, wave: 0, tint: 1, glass: 0.4, grain: true, liquid: false },
}

function Range({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="text-muted-foreground">{Math.round(value * 100)}%</span></span>
      <input
        type="range" min={0} max={1} step={0.01} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-[var(--primary)]"
      />
    </label>
  )
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm">
      {label}
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-[var(--primary)]" />
    </label>
  )
}

export function CustomizePanel() {
  const { user } = useAuth()
  const { openAuthDialog } = useAuthDialog()
  const [style, setStyle] = useState<StyleId>('vetro')
  const [icon, setIcon] = useState<string>('classic')
  const [tunes, setTunes] = useState<Record<StyleId, Tune>>(DEFAULTS)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const db = getDb()
    if (!db || !user) return
    getDoc(doc(db, 'users', user.uid, 'sync', 'appearance'))
      .then((snap) => {
        const d = snap.data()
        if (!d) return
        if (STYLES.some((s) => s.id === d.style)) setStyle(d.style as StyleId)
        if (ICONS.some((i) => i.id === d.icon)) setIcon(d.icon as string)
        if (d.perStyle) {
          setTunes((cur) => {
            const next = { ...cur }
            for (const s of STYLES) if (d.perStyle[s.id]) next[s.id] = { ...cur[s.id], ...d.perStyle[s.id] }
            return next
          })
        }
      })
      .catch(() => {})
  }, [user])

  const tune = tunes[style]
  const set = (patch: Partial<Tune>) => setTunes((t) => ({ ...t, [style]: { ...t[style], ...patch } }))

  async function save() {
    if (!user) return openAuthDialog()
    const db = getDb()
    if (!db) return
    setSaving(true)
    try {
      await setDoc(
        doc(db, 'users', user.uid, 'sync', 'appearance'),
        { style, icon, perStyle: { [style]: tune }, updatedAt: serverTimestamp() },
        { merge: true },
      )
      toast.success('Saved. Open the app to apply it.')
    } catch {
      toast.error('Could not save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid gap-5">
      <section className="panel p-6">
        <h2 className="font-bold">Style</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STYLES.map((s) => (
            <button
              key={s.id} type="button" onClick={() => setStyle(s.id)} aria-pressed={style === s.id}
              className={`rounded-xl border p-4 text-start transition-colors ${style === s.id ? 'border-primary bg-primary/15' : 'border-border hover:bg-accent/50'}`}
            >
              <p className="font-semibold">{s.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
            </button>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold">Fine tuning for {STYLES.find((s) => s.id === style)?.name}</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <p className="mb-2 text-sm">Animations</p>
            <div className="flex gap-2">
              {MOTION.map((m, i) => (
                <button
                  key={m} type="button" onClick={() => set({ motion: i })}
                  className={`h-9 flex-1 rounded-full text-xs font-semibold ${tune.motion === i ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <Range label="Bottom fade" value={tune.fade} onChange={(v) => set({ fade: v })} />
          {style === 'vetro' && (
            <>
              <Range label="Wave in background" value={tune.wave} onChange={(v) => set({ wave: v })} />
              <Range label="Cover color strength" value={tune.tint} onChange={(v) => set({ tint: v })} />
              <Range label="Glass clarity" value={tune.glass} onChange={(v) => set({ glass: v })} />
              <Toggle label="Film grain" value={tune.grain} onChange={(v) => set({ grain: v })} />
              <Toggle label="Liquid glass bar" value={tune.liquid} onChange={(v) => set({ liquid: v })} />
            </>
          )}
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="font-bold">App icon</h2>
        <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {ICONS.map((i) => (
            <button
              key={i.id} type="button" onClick={() => setIcon(i.id)} aria-pressed={icon === i.id}
              className={`flex flex-col items-center gap-2 rounded-xl border p-3 ${icon === i.id ? 'border-primary bg-primary/15' : 'border-border hover:bg-accent/50'}`}
            >
              <span
                className="grid size-14 place-items-center rounded-[22%] text-lg font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${i.a}, ${i.b})` }}
                aria-hidden="true"
              >
                R
              </span>
              <span className="text-xs">{i.name}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button className="rounded-full" onClick={save} disabled={saving}>
          {user ? 'Save to my account' : 'Sign in to save'}
        </Button>
        <Button variant="secondary" className="gap-2 rounded-full" onClick={() => openApply(style, icon)}>
          <Smartphone className="size-4" aria-hidden="true" />
          Open in app
        </Button>
      </div>
    </div>
  )
}
