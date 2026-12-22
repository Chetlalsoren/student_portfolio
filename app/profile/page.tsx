import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Pencil } from 'lucide-react'
import { Card, CardHeader, PageHeader, Badge } from '@/components/portal/ui'
import { Button } from '@/components/ui/button'
import { student, overallAttendance } from '@/lib/data'

export const metadata: Metadata = { title: 'My Profile — Campus Portal' }

function InfoGrid({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k} className="flex flex-col gap-0.5">
          <dt className="text-xs font-medium text-muted-foreground">{k}</dt>
          <dd className="text-sm font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="My Profile"
        description="Your personal, academic and guardian information on record."
        action={
          <Button>
            <Pencil aria-hidden="true" />
            Request update
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center gap-4 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground ring-4 ring-secondary">
            {student.initials}
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold">{student.name}</h2>
            <p className="font-mono text-sm text-muted-foreground">{student.rollNo}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge>{student.semester}</Badge>
            <Badge tone="green">Active</Badge>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 border-t pt-4">
            <div>
              <p className="font-mono text-2xl font-bold text-primary">{student.cgpa}</p>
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
              {student.phone}
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="leading-relaxed">{student.address}</span>
            </li>
          </ul>
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader title="Academic details" />
            <InfoGrid
              items={[
                ['Program', student.program],
                ['Current semester', student.semester],
                ['Section', student.section],
                ['Batch', student.batch],
                ['Faculty advisor', student.advisor],
                ['Credits earned', `${student.credits} / 160`],
              ]}
            />
          </Card>
          <Card>
            <CardHeader title="Personal details" />
            <InfoGrid
              items={[
                ['Date of birth', student.dob],
                ['Gender', student.gender],
                ['Blood group', student.bloodGroup],
                ['Email', student.email],
              ]}
            />
          </Card>
          <Card>
            <CardHeader title="Guardian" />
            <InfoGrid
              items={[
                ['Name', student.guardian],
                ['Contact', student.guardianPhone],
              ]}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}
