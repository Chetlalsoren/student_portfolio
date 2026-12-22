import type { Metadata } from 'next'
import { AlertTriangle } from 'lucide-react'
import { Card, CardHeader, PageHeader, Progress, Badge } from '@/components/portal/ui'
import { subjects, attendanceCalendar, attendancePercent, overallAttendance, type DayStatus } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Attendance — Campus Portal' }

const statusStyle: Record<DayStatus, string> = {
  present: 'bg-success/15 text-success font-semibold',
  absent: 'bg-destructive/12 text-destructive font-semibold',
  leave: 'bg-warning/20 text-foreground font-semibold',
  holiday: 'bg-muted text-muted-foreground',
  none: 'text-muted-foreground',
}

const legend: { key: DayStatus; label: string; dot: string }[] = [
  { key: 'present', label: 'Present', dot: 'bg-success' },
  { key: 'absent', label: 'Absent', dot: 'bg-destructive' },
  { key: 'leave', label: 'On leave', dot: 'bg-warning' },
  { key: 'holiday', label: 'Holiday', dot: 'bg-muted-foreground/40' },
]

function classesNeeded(attended: number, total: number) {
  let n = 0
  while ((attended + n) / (total + n) < 0.75) n++
  return n
}

export default function AttendancePage() {
  const totalAttended = subjects.reduce((a, s) => a + s.attended, 0)
  const totalClasses = subjects.reduce((a, s) => a + s.total, 0)
  const lowSubjects = subjects.filter((s) => attendancePercent(s) < 80)
  const leadingBlanks = 2 // December 2026 begins on Tuesday

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <PageHeader title="Attendance Tracker" description="Minimum 75% attendance is required in every subject to sit for end-semester exams." />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Overall attendance</p>
          <p className="font-mono text-4xl font-bold text-primary">{overallAttendance}%</p>
          <Progress value={overallAttendance} />
        </Card>
        <Card className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Classes attended</p>
          <p className="font-mono text-4xl font-bold">
            {totalAttended}
            <span className="text-lg text-muted-foreground"> / {totalClasses}</span>
          </p>
          <p className="text-xs text-muted-foreground">Across {subjects.length} subjects this semester</p>
        </Card>
        <Card className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Needs attention</p>
          <p className="font-mono text-4xl font-bold text-destructive">{lowSubjects.length}</p>
          <p className="text-xs text-muted-foreground">Subjects below 80%</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader title="Subject-wise attendance" />
          <ul className="flex flex-col gap-5">
            {subjects.map((s) => {
              const pct = attendancePercent(s)
              const need = classesNeeded(s.attended, s.total)
              return (
                <li key={s.code} className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        <span className="font-mono">{s.code}</span> · {s.faculty}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {s.attended}/{s.total}
                      </span>
                      <Badge tone={pct >= 85 ? 'green' : pct >= 75 ? 'blue' : 'red'}>{pct}%</Badge>
                    </div>
                  </div>
                  <Progress value={pct} />
                  {pct < 80 && (
                    <p className="flex items-center gap-1.5 text-xs text-destructive">
                      <AlertTriangle className="size-3.5" aria-hidden="true" />
                      {need > 0
                        ? `Attend the next ${need} classes to reach 75%`
                        : 'Close to the 75% threshold — avoid missing classes'}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="December 2026" />
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-1 font-semibold text-muted-foreground">
                {d}
              </div>
            ))}
            {Array.from({ length: leadingBlanks }).map((_, i) => (
              <div key={`b${i}`} aria-hidden="true" />
            ))}
            {attendanceCalendar.map(({ day, status }) => (
              <div
                key={day}
                className={cn(
                  'flex aspect-square items-center justify-center rounded-lg text-sm',
                  statusStyle[status],
                  day === 22 && 'ring-2 ring-primary',
                )}
                title={status === 'none' ? undefined : status}
              >
                <span className="sr-only">{`December ${day}: ${status === 'none' ? 'upcoming' : status}`}</span>
                <span aria-hidden="true">{day}</span>
              </div>
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {legend.map((l) => (
              <li key={l.key} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className={cn('size-2.5 rounded-full', l.dot)} aria-hidden="true" />
                {l.label}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
