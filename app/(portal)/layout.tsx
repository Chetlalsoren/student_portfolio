import { Sidebar } from '@/components/portal/sidebar'
import { Topbar } from '@/components/portal/topbar'
import { getStudent } from '@/lib/session'

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const student = await getStudent()
  const user = {
    name: student.name,
    initials: student.initials,
    subtitle: student.profile?.rollNo ?? student.email,
  }

  return (
    <div className="flex min-h-dvh">
      <Sidebar user={user} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar user={user} />
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  )
}
