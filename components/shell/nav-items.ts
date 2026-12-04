import { Cpu, House, Music, Palette, Settings, ShoppingCart, SlidersHorizontal, User, type LucideIcon } from 'lucide-react'

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
  badge?: string
  /** shown in the phone tab bar (keep this to exactly 5) */
  mobile?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Home', icon: House, mobile: true },
  { href: '/music', label: 'Music', icon: Music, mobile: true },
  { href: '/store', label: 'Store', icon: ShoppingCart, mobile: true },
  { href: '/customize', label: 'Customize', icon: SlidersHorizontal, mobile: true },
  { href: '/creator', label: 'Creator', icon: Palette },
  { href: '/ai', label: 'R4Vn AI', icon: Cpu, badge: 'NEW' },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings, mobile: true },
]
