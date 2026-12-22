'use client'

import Link from 'next/link'
import { useTransition } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { authClient } from '@/lib/auth-client'
import { navItems } from './nav-items'

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <ul className="flex flex-col gap-1">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              )}
            >
              <Icon className="size-4.5 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 px-2">
      <span className="flex size-9 items-center justify-center rounded-lg bg-sidebar-primary font-bold text-sidebar-primary-foreground">
        CP
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base font-bold text-sidebar-accent-foreground">Campus Portal</span>
        <span className="text-xs text-sidebar-foreground/80">Student Workspace</span>
      </span>
    </Link>
  )
}

export type PortalUser = { name: string; initials: string; subtitle: string }

function SignOutButton() {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await authClient.signOut()
          router.push('/sign-in')
          router.refresh()
        })
      }
      className="rounded-md p-1.5 text-sidebar-foreground hover:bg-sidebar hover:text-sidebar-accent-foreground disabled:opacity-50"
      aria-label="Sign out"
      title="Sign out"
    >
      <LogOut className="size-4" />
    </button>
  )
}

export function SidebarFooter({ user }: { user: PortalUser }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-sidebar-accent p-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
        {user.initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-sidebar-accent-foreground">{user.name}</p>
        <p className="truncate font-mono text-xs text-sidebar-foreground/80">{user.subtitle}</p>
      </div>
      <SignOutButton />
    </div>
  )
}

export function Sidebar({ user }: { user: PortalUser }) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 bg-sidebar px-4 py-6 lg:flex">
      <Brand />
      <nav aria-label="Main" className="flex-1 overflow-y-auto">
        <NavLinks />
      </nav>
      <SidebarFooter user={user} />
    </aside>
  )
}
