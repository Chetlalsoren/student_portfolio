import type { Metadata } from 'next'
import { PageHeader, Card, Badge } from '@/components/portal/ui'
import { timetable, timeSlots, type Slot } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Class Timetable — Campus Portal' }

const today = 'Tuesday'

function SlotCell({ slot }: { slot: Slot }) {
  if (!slot) return <span className="text-xs text-muted-foreground">Free</span>
  return (
    <div
      className={cn(
        'flex h-full flex-col gap-1 rounded-lg p-2.5',
        slot.type === 'Lab' ? 'bg-success/10' : slot.type === 'Tutorial' ? 'bg-warning/15' : 'bg-secondary',
      )}
    >
      <span className="text-xs font-semibold leading-snug text-foreground">{slot.subject}</span>
      <span className="text-[11px] text-muted-foreground">{slot.room}</span>
    </div>
  )
}

export default function TimetablePage() {
  const days = Object.keys(timetable)
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Class Timetable"
        description="Semester 6 · Section B · Lunch break 13:15 – 14:00"
        action={
          <div className="flex gap-2">
            <Badge>Lecture</Badge>
            <Badge tone="green">Lab</Badge>
            <Badge tone="amber">Tutorial</Badge>
          </div>
        }
      />

      <Card className="hidden overflow-x-auto p-0 md:block md:p-0">
        <table className="w-full min-w-3xl border-collapse text-left">
          <caption className="sr-only">Weekly class timetable</caption>
          <thead>
            <tr className="border-b bg-muted">
              <th scope="col" className="w-28 p-4 text-xs font-semibold text-muted-foreground">
                Day
              </th>
              {timeSlots.map((t) => (
                <th key={t} scope="col" className="p-4 font-mono text-xs font-semibold text-muted-foreground">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d} className={cn('border-b last:border-0', d === today && 'bg-primary/5')}>
                <th scope="row" className="p-4 text-sm font-semibold">
                  <span className="flex flex-col gap-1">
                    {d}
                    {d === today && <span className="text-xs font-medium text-primary">Today</span>}
                  </span>
                </th>
                {timetable[d].map((slot, i) => (
                  <td key={i} className="h-20 p-2 align-top">
                    <SlotCell slot={slot} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="flex flex-col gap-4 md:hidden">
        {days.map((d) => (
          <Card key={d} className={cn(d === today && 'border-primary')}>
            <h2 className="mb-3 flex items-center justify-between text-base font-semibold">
              {d}
              {d === today && <Badge>Today</Badge>}
            </h2>
            <ul className="flex flex-col gap-2">
              {timetable[d].map((slot, i) => (
                <li key={i} className="flex items-stretch gap-3">
                  <span className="w-12 shrink-0 pt-2.5 font-mono text-xs font-semibold text-primary">{timeSlots[i]}</span>
                  <div className="flex-1">
                    <SlotCell slot={slot} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
