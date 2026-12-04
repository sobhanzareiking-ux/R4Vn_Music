'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '@/components/shell/nav-items'
import { isActive } from '@/components/shell/sidebar'

/**
 * Phone tab bar. A floating glass pill like the app's bar:
 * always 5 equal tabs that fit the screen width (no sideways scrolling),
 * with a glass bubble that slides to the selected tab with a small spring overshoot.
 */
export function MobileNav() {
  const pathname = usePathname()
  const items = NAV_ITEMS.filter((i) => i.mobile)
  const index = items.findIndex((i) => isActive(pathname, i.href))

  return (
    <nav
      aria-label="Main"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="glass pointer-events-auto relative mx-auto grid h-16 max-w-md grid-cols-5 rounded-full p-1.5 shadow-[0_10px_36px_-8px_rgb(0_0_0/0.6)]">
        <span
          aria-hidden="true"
          className="bubble absolute inset-y-1.5 start-1.5 w-[calc((100%-0.75rem)/5)] transition-[transform,opacity] duration-[550ms] ease-[cubic-bezier(0.34,1.45,0.64,1)]"
          style={{ transform: `translateX(${Math.max(index, 0) * 100}%)`, opacity: index < 0 ? 0 : 1 }}
        />
        {items.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`press relative z-10 flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-medium transition-colors ${
                active ? 'text-foreground' : 'text-muted-foreground'
              }`}
            >
              <item.icon className="size-[22px] shrink-0" aria-hidden="true" />
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
