export interface Track {
  id: string
  title: string
  artist: string
  genre: string
  url: string
  rpCost: number
  minLevel: number
  hue: number
  cover?: string
}

export const GENRES = ['All', 'Electronic', 'Lo-fi', 'Ambient', 'Cinematic'] as const

const sample = (n: number) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`

// DEMO tracks: free SoundHelix examples used only to test the pipeline. Replace with music you own or have a licence for.
// Sample tracks for testing. Only add music you have the legal right to distribute
// (your own, Creative Commons / royalty-free, or with the artist's permission).
export const CATALOG: Track[] = [
  { id: 't01', title: 'The Void', artist: 'SoundHelix (demo)', genre: 'Cinematic', url: sample(1), rpCost: 0, minLevel: 1, hue: 295, cover: '/images/moon.png' },
  { id: 't02', title: 'Neon Dreams', artist: 'SoundHelix (demo)', genre: 'Electronic', url: sample(2), rpCost: 0, minLevel: 1, hue: 320, cover: '/images/synthwave.png' },
  { id: 't03', title: 'Lost in Space', artist: 'SoundHelix (demo)', genre: 'Ambient', url: sample(3), rpCost: 0, minLevel: 1, hue: 280, cover: '/images/nebula.png' },
  { id: 't04', title: 'Digital Silence', artist: 'SoundHelix (demo)', genre: 'Ambient', url: sample(4), rpCost: 0, minLevel: 1, hue: 260, cover: '/images/starfall.png' },
  { id: 't05', title: 'Midnight Circuit', artist: 'SoundHelix (demo)', genre: 'Electronic', url: sample(5), rpCost: 20, minLevel: 1, hue: 340 },
  { id: 't06', title: 'Rainy Cassette', artist: 'SoundHelix (demo)', genre: 'Lo-fi', url: sample(6), rpCost: 20, minLevel: 1, hue: 250 },
  { id: 't07', title: 'Desert Static', artist: 'SoundHelix (demo)', genre: 'Ambient', url: sample(7), rpCost: 40, minLevel: 2, hue: 300 },
  { id: 't08', title: 'End Credits', artist: 'SoundHelix (demo)', genre: 'Cinematic', url: sample(8), rpCost: 60, minLevel: 2, hue: 310 },
  { id: 't09', title: 'Matrix 2084', artist: 'SoundHelix (demo)', genre: 'Electronic', url: sample(9), rpCost: 100, minLevel: 3, hue: 270, cover: '/images/neon-city.png' },
  { id: 't10', title: 'Glass Clouds', artist: 'SoundHelix (demo)', genre: 'Ambient', url: sample(10), rpCost: 120, minLevel: 3, hue: 285 },
  { id: 't11', title: 'White Raven', artist: 'SoundHelix (demo)', genre: 'Cinematic', url: sample(11), rpCost: 250, minLevel: 4, hue: 305 },
  { id: 't12', title: 'Echo in the Dark', artist: 'SoundHelix (demo)', genre: 'Electronic', url: sample(12), rpCost: 300, minLevel: 4, hue: 330 },
]

export const TRACKS_BY_ID: Record<string, Track> = Object.fromEntries(CATALOG.map((t) => [t.id, t]))
