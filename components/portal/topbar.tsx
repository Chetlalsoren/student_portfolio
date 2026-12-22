'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Bell, Menu, Search, X } from 'lucide-react'
import Link from 'next/link'
import { Brand, NavLinks, SidebarFooter, type PortalUser } from './sidebar'
import { navItems } from './nav-items'

export function Topbar({ user }: { user: PortalUser }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const current =
    navItems.find((n) => (n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)))?.label ??
    'Dashboard'

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur md:px-8">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg p-2 text-foreground hover:bg-muted lg:hidden"
          aria-label="Open navigation"
          aria-expanded={open}
        >
          <Menu className="size-5" />
        </button>
        <p className="text-sm font-semibold text-foreground lg:hidden">{current}</p>

        <label className="relative hidden w-full max-w-sm md:block">
          <span className="sr-only">Search the portal</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search notes, assignments, notices…"
            className="h-10 w-full rounded-lg border bg-muted pr-3 pl-9 text-sm placeholder:text-muted-foreground focus:bg-card focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </label>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/notices"
            className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Notifications, 2 new"
          >
            <Bell className="size-5" />
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" aria-hidden="true" />
          </Link>
          <Link href="/profile" className="flex items-center gap-2 rounded-lg p-1 pr-2 hover:bg-muted">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {user.initials}
            </span>
            <span className="hidden text-sm font-medium sm:inline">{user.name.split(' ')[0]}</span>
          </Link>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/40 animate-in fade-in"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col gap-8 bg-sidebar px-4 py-6 animate-in slide-in-from-left">
            <div className="flex items-center justify-between">
              <Brand />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-sidebar-foreground hover:bg-sidebar-accent"
                aria-label="Close navigation"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Main" className="flex-1 overflow-y-auto">
              <NavLinks onNavigate={() => setOpen(false)} />
            </nav>
            <SidebarFooter user={user} />
          </div>
        </div>
      )}
    </>
  )
}
