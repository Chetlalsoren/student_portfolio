import { CalendarCheck, ClipboardList, GraduationCap } from 'lucide-react'

const perks = [
  { icon: CalendarCheck, text: 'Subject-wise attendance at a glance' },
  { icon: ClipboardList, text: 'Submit assignments before the deadline' },
  { icon: GraduationCap, text: 'Results, notes and notices in one place' },
]

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="flex flex-col gap-8 bg-sidebar px-6 py-8 lg:w-[44%] lg:justify-between lg:px-12 lg:py-12">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-sidebar-primary font-bold text-sidebar-primary-foreground">
            CP
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold text-sidebar-accent-foreground">Campus Portal</span>
            <span className="text-xs text-sidebar-foreground/80">Student Workspace</span>
          </span>
        </div>
        <div className="hidden flex-col gap-6 lg:flex">
          <p className="text-balance text-4xl font-bold leading-tight text-sidebar-accent-foreground">
            Your semester, organised in one calm place.
          </p>
          <ul className="flex flex-col gap-4">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-sidebar-foreground">
                <span className="flex size-9 items-center justify-center rounded-lg bg-sidebar-accent">
                  <Icon className="size-4.5 text-sidebar-accent-foreground" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="hidden text-xs text-sidebar-foreground/70 lg:block">
          {'© 2026 Campus Portal · Office of Academic Affairs'}
        </p>
      </aside>
      <main className="flex flex-1 items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-3xl font-bold">{title}</h1>
            <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
