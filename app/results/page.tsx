import type { Metadata } from 'next'
import { Download } from 'lucide-react'
import { PageHeader, Card, CardHeader, Badge } from '@/components/portal/ui'
import { Button } from '@/components/ui/button'
import { examResults, student } from '@/lib/data'

export const metadata: Metadata = { title: 'Examination Results — Campus Portal' }

export default function ResultsPage() {
  const { current, semesters } = examResults
  const total = current.rows.reduce((a, r) => a + r.obtained, 0)
  const max = current.rows.reduce((a, r) => a + r.max, 0)
  const pct = ((total / max) * 100).toFixed(1)

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        title="Examination Results"
        description={`${current.title} · Published ${current.published}`}
        action={
          <Button variant="outline">
            <Download aria-hidden="true" />
            Download marksheet
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-muted-foreground">Total marks</p>
          <p className="mt-1 font-mono text-3xl font-bold">
            {total}
            <span className="text-base text-muted-foreground"> / {max}</span>
          </p>
        </Card>
        <Card>
          <p className="text-sm text-muted-foreground">Percentage</p>
          <p className="mt-1 font-mono text-3xl font-bold text-primary">{pct}%</p>
        </Card>
        <Card>
          <p className="text-sm text-muted-foreground">Cumulative GPA</p>
          <p className="mt-1 font-mono text-3xl font-bold">{student.cgpa}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="overflow-x-auto lg:col-span-2">
          <CardHeader title="Subject-wise marks" />
          <table className="w-full min-w-md text-left text-sm">
            <caption className="sr-only">Marks obtained in each subject</caption>
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th scope="col" className="pb-3 font-semibold">Subject</th>
                <th scope="col" className="pb-3 text-right font-semibold">Marks</th>
                <th scope="col" className="pb-3 pl-4 font-semibold">Score</th>
                <th scope="col" className="pb-3 text-right font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody>
              {current.rows.map((r) => {
                const p = Math.round((r.obtained / r.max) * 100)
                return (
                  <tr key={r.code} className="border-b last:border-0">
                    <td className="py-3.5">
                      <p className="font-semibold">{r.subject}</p>
                      <p className="font-mono text-xs text-muted-foreground">{r.code}</p>
                    </td>
                    <td className="py-3.5 text-right font-mono">
                      {r.obtained}/{r.max}
                    </td>
                    <td className="w-1/3 py-3.5 pl-4">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${p}%` }} />
                      </div>
                    </td>
                    <td className="py-3.5 text-right">
                      <Badge tone={r.grade === 'A+' ? 'green' : 'blue'}>{r.grade}</Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>

        <Card>
          <CardHeader title="SGPA trend" />
          <ul className="flex h-56 items-end justify-between gap-3" aria-label="SGPA by semester">
            {semesters.map((s) => (
              <li key={s.sem} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="font-mono text-xs font-semibold">{s.sgpa.toFixed(1)}</span>
                <div
                  className="w-full rounded-t-lg bg-primary/80 transition-colors hover:bg-primary"
                  style={{ height: `${((s.sgpa - 6) / 4) * 100}%` }}
                  aria-hidden="true"
                />
                <span className="text-xs text-muted-foreground">{s.sem}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Your SGPA has improved for 4 consecutive semesters. Keep it up!
          </p>
        </Card>
      </div>
    </div>
  )
}
