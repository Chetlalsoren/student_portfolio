import Link from 'next/link'
import { CalendarCheck, ClipboardList, GraduationCap, Award, Clock, MapPin } from 'lucide-react'
import { Card, CardHeader, Progress, Badge } from '@/components/portal/ui'
import {
  student,
  subjects,
  assignments,
  notices,
  timetable,
  timeSlots,
  overallAttendance,
  attendancePercent,
} from '@/lib/data'
import { getStudent, getSubmittedAssignmentIds } from '@/lib/session'

const today = 'Tuesday'

export default async function DashboardPage() {
  const [me, submittedIds] = await Promise.all([getStudent(), getSubmittedAssignmentIds()])
  const pending = assignments.filter((a) => a.status === 'pending' && !submittedIds.includes(a.id))
  const todaysClasses = timetable[today]
    .map((slot, i) => (slot ? { ...slot, time: timeSlots[i] } : null))
    .filter((s): s is NonNullable<typeof s> => s !== null)

  const stats = [
    { label: 'Overall attendance', value: `${overallAttendance}%`, icon: CalendarCheck, href: '/attendance' },
    { label: 'Current CGPA', value: student.cgpa.toFixed(2), icon: GraduationCap, href: '/results' },
    { label: 'Pending assignments', value: pending.length.toString(), icon: ClipboardList, href: '/assignments' },
    { label: 'Credits earned', value: student.credits.toString(), icon: Award, href: '/profile' },
  ]

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <section className="relative overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-accent-foreground md:p-8">
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-sidebar-foreground">Tuesday, 22 December 2026</p>
            <h1 className="text-2xl font-bold tracking-tight text-balance md:text-4xl">
              Good morning, {me.name.split(' ')[0]}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-sidebar-foreground text-pretty">
              You have {todaysClasses.length} classes today and {pending.length} assignments due this week.
              Your next exam block begins 12 January.
            </p>
          </div>
          <div className="flex flex-col gap-1 rounded-xl bg-sidebar-accent p-4 md:min-w-64">
            <p className="text-xs font-semibold tracking-wide text-sidebar-foreground uppercase">Next class</p>
            <p className="text-lg font-semibold">{todaysClasses[0].subject}</p>
            <p className="flex items-center gap-3 text-sm text-sidebar-foreground">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" aria-hidden="true" />
                {todaysClasses[0].time}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden="true" />
                {todaysClasses[0].room}
              </span>
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="group flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md md:p-5"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-mono text-2xl font-bold md:text-3xl">{value}</span>
              <span className="text-xs text-muted-foreground md:text-sm">{label}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Today's schedule" href="/timetable" linkLabel="Full timetable" />
          <ol className="flex flex-col gap-3">
            {todaysClasses.map((c) => (
              <li key={c.time} className="flex items-center gap-4 rounded-xl border p-3">
                <span className="w-14 shrink-0 font-mono text-sm font-semibold text-primary">{c.time}</span>
                <span className="h-10 w-px bg-border" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{c.subject}</p>
                  <p className="text-xs text-muted-foreground">{c.room}</p>
                </div>
                <Badge tone={c.type === 'Lab' ? 'green' : c.type === 'Tutorial' ? 'amber' : 'blue'}>{c.type}</Badge>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <CardHeader title="Due soon" href="/assignments" />
          <ul className="flex flex-col gap-3">
            {pending.map((a) => (
              <li key={a.id} className="flex flex-col gap-1 rounded-xl bg-muted p-3">
                <p className="text-sm font-semibold leading-snug">{a.title}</p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">{a.subject}</span>
                  <Badge tone={a.daysLeft <= 2 ? 'red' : 'blue'}>
                    {a.daysLeft} {a.daysLeft === 1 ? 'day' : 'days'} left
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Attendance by subject" href="/attendance" />
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {subjects.map((s) => {
              const pct = attendancePercent(s)
              return (
                <li key={s.code} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="font-mono font-semibold">{pct}%</span>
                  </div>
                  <Progress value={pct} />
                </li>
              )
            })}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Latest notices" href="/notices" />
          <ul className="flex flex-col divide-y">
            {notices.slice(0, 4).map((n) => (
              <li key={n.id} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2">
                  {n.important && <span className="size-2 rounded-full bg-destructive" aria-label="Important" />}
                  <p className="text-sm font-semibold leading-snug">{n.title}</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {n.category} · {n.date}
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
