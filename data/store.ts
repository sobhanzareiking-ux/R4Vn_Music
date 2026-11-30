export type StoreKind = 'themes' | 'animations' | 'visualizers'

export interface StoreItem {
  id: string
  name: string
  kind: StoreKind
  rpCost: number
  minLevel: number
  image: string
}

export const STORE_TABS: { id: StoreKind; label: string }[] = [
  { id: 'themes', label: 'Themes' },
  { id: 'animations', label: 'Animations' },
  { id: 'visualizers', label: 'Visualizers' },
]

export const STORE_ITEMS: StoreItem[] = [
  { id: 'th-nebula', name: 'Nebula', kind: 'themes', rpCost: 800, minLevel: 3, image: '/images/nebula.png' },
  { id: 'th-retro-crt', name: 'Retro CRT', kind: 'themes', rpCost: 600, minLevel: 3, image: '/images/retro-crt.png' },
  { id: 'th-matrix-rain', name: 'Matrix Rain', kind: 'themes', rpCost: 700, minLevel: 3, image: '/images/matrix-rain.png' },
  { id: 'th-moonlight', name: 'Moonlight', kind: 'themes', rpCost: 500, minLevel: 2, image: '/images/moon.png' },
  { id: 'th-synthwave', name: 'Synthwave Grid', kind: 'themes', rpCost: 650, minLevel: 3, image: '/images/synthwave.png' },
  { id: 'th-neon-city', name: 'Neon City', kind: 'themes', rpCost: 900, minLevel: 4, image: '/images/neon-city.png' },
  { id: 'an-starfall', name: 'Starfall', kind: 'animations', rpCost: 450, minLevel: 4, image: '/images/starfall.png' },
  { id: 'an-glitch', name: 'Glitch Pulse', kind: 'animations', rpCost: 550, minLevel: 4, image: '/images/retro-crt.png' },
  { id: 'an-code-flow', name: 'Code Flow', kind: 'animations', rpCost: 600, minLevel: 4, image: '/images/matrix-rain.png' },
  { id: 'vz-spectrum', name: 'Spectrum Nova', kind: 'visualizers', rpCost: 400, minLevel: 4, image: '/images/nebula.png' },
  { id: 'vz-grid', name: 'Grid Runner', kind: 'visualizers', rpCost: 500, minLevel: 4, image: '/images/synthwave.png' },
  { id: 'vz-skyline', name: 'Skyline Beats', kind: 'visualizers', rpCost: 650, minLevel: 5, image: '/images/neon-city.png' },
]

export const STORE_BY_ID: Record<string, StoreItem> = Object.fromEntries(STORE_ITEMS.map((i) => [i.id, i]))
