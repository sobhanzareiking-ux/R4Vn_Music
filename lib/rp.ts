export interface Level {
  level: number
  name: string
  minEarned: number
  perks: string[]
}

export const LEVELS: Level[] = [
  { level: 1, name: 'Newcomer', minEarned: 0, perks: ['Send free tracks to your app', 'Favorites synced everywhere'] },
  { level: 2, name: 'Listener', minEarned: 200, perks: ['Create playlists on the web', 'Two-way sync between site and app'] },
  { level: 3, name: 'Enthusiast', minEarned: 600, perks: ['Premium tracks', 'Basic themes in the store'] },
  { level: 4, name: 'Vibe Master', minEarned: 1200, perks: ['Animations and visualizers', 'Priority auto-download queue'] },
  { level: 5, name: 'Legend', minEarned: 2000, perks: ['Early access to new drops', 'R4Vn AI Studio access'] },
  { level: 6, name: 'Mythic', minEarned: 3500, perks: ['Exclusive profile badge', 'Creator tools'] },
]

export function getLevel(totalEarned: number): Level {
  let current = LEVELS[0]
  for (const l of LEVELS) if (totalEarned >= l.minEarned) current = l
  return current
}

export function getNextLevel(totalEarned: number): Level | null {
  return LEVELS.find((l) => l.minEarned > totalEarned) ?? null
}

export function levelProgress(totalEarned: number): number {
  const next = getNextLevel(totalEarned)
  if (!next) return 100
  return Math.min(100, (totalEarned / next.minEarned) * 100)
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(n))
}
