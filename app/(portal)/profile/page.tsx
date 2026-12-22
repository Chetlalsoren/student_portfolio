import type { Metadata } from 'next'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Card, CardHeader, PageHeader, Badge } from '@/components/portal/ui'
import { ProfileForm } from '@/components/portal/profile-form'
import { student as academicRecord, overallAttendance } from '@/lib/data'
import { getStudent } from '@/lib/session'

export const metadata: Metadata = { title: 'My Profile — Campus Portal' }

const notSet = 'Not added yet'

function formatDob(value: string | null | undefined) {
  if (!value) return notSet
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function InfoGrid({ items }: { items: [string, string | null | undefined][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k} className="flex flex-col gap-0.5">
          <dt className="text-xs font-medium text-muted-foreground">{k}</dt>
          <dd className={v ? 'text-sm font-semibold' : 'text-sm text-muted-foreground'}>{v || notSet}</dd>
        </div>
      ))}
    </dl>
  )
}

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string }>
}) {
  const [{ welcome }, student] = await Promise.all([searchParams, getStudent()])
  const p = student.profile
  const isNew = !p?.rollNo

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="My Profile"
        description={
          isNew
            ? 'Add your roll number and program details to complete your student record.'
            : 'Your personal, academic and guardian information on record.'
        }
        action={<ProfileForm key={p?.updatedAt?.toString() ?? 'new'} profile={p} startOpen={welcome === '1' && isNew} />}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center gap-4 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground ring-4 ring-secondary">
            {student.initials}
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold">{student.name}</h2>
            <p className="font-mono text-sm text-muted-foreground">{p?.rollNo ?? 'Roll no. pending'}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {p?.semester && <Badge>{p.semester}</Badge>}
            <Badge tone="green">Active</Badge>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 border-t pt-4">
            <div>
              <p className="font-mono text-2xl font-bold text-primary">{academicRecord.cgpa}</p>
              <p className="text-xs text-muted-foreground">CGPA</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-primary">{overallAttendance}%</p>
              <p className="text-xs text-muted-foreground">Attendance</p>
            </div>
          </div>
          <ul className="flex w-full flex-col gap-3 border-t pt-4 text-left text-sm">
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">{student.email}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {p?.phone ?? <span className="text-muted-foreground">{notSet}</span>}
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="leading-relaxed">{p?.address ?? <span className="text-muted-foreground">{notSet}</span>}</span>
            </li>
          </ul>
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader title="Academic details" />
            <InfoGrid
              items={[
                ['Program', p?.program],
                ['Current semester', p?.semester],
                ['Section', p?.section],
                ['Roll number', p?.rollNo],
                ['Faculty advisor', academicRecord.advisor],
                ['Credits earned', `${academicRecord.credits} / 160`],
              ]}
            />
          </Card>
          <Card>
            <CardHeader title="Personal details" />
            <InfoGrid
              items={[
                ['Full name', student.name],
                ['Email', student.email],
                ['Date of birth', p?.dateOfBirth ? formatDob(p.dateOfBirth) : null],
                ['Phone', p?.phone],
              ]}
            />
          </Card>
          <Card>
            <CardHeader title="Guardian" />
            <InfoGrid
              items={[
                ['Name', p?.guardian],
                ['Contact', p?.guardianPhone],
              ]}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}
