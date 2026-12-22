'use client'

import { useOptimistic, useState, useTransition } from 'react'
import { CalendarDays, Upload, CheckCircle2 } from 'lucide-react'
import { assignments, type Assignment } from '@/lib/data'
import { submitAssignment } from '@/app/actions/assignments'
import { Button } from '@/components/ui/button'
import { FilterPills, Badge } from './ui'

const tabs = ['All', 'Pending', 'Submitted', 'Graded'] as const
type Tab = (typeof tabs)[number]

function StatusBadge({ a }: { a: Assignment }) {
  if (a.status === 'graded') return <Badge tone="green">Graded · {a.marks}</Badge>
  if (a.status === 'submitted') return <Badge tone="gray">Submitted</Badge>
  return <Badge tone={a.daysLeft <= 2 ? 'red' : 'amber'}>Due in {a.daysLeft} days</Badge>
}

export function AssignmentsList({ submittedIds }: { submittedIds: string[] }) {
  const [tab, setTab] = useState<Tab>('All')
  const [error, setError] = useState<string | null>(null)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [, startTransition] = useTransition()
  const [submitted, addSubmitted] = useOptimistic(new Set(submittedIds), (s, id: string) =>
    new Set(s).add(id),
  )

  function submit(id: string) {
    setError(null)
    setPendingId(id)
    startTransition(async () => {
      addSubmitted(id)
      const res = await submitAssignment(id)
      if (!res.ok) setError(res.message)
      setPendingId(null)
    })
  }

  const list = assignments
    .map((a) => (submitted.has(a.id) ? { ...a, status: 'submitted' as const } : a))
    .filter((a) => tab === 'All' || a.status === tab.toLowerCase())

  const counts = {
    pending: assignments.filter((a) => a.status === 'pending' && !submitted.has(a.id)).length,
    done: assignments.filter((a) => a.status !== 'pending' || submitted.has(a.id)).length,
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterPills label="Filter assignments" options={tabs} value={tab} onChange={setTab} />
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{counts.pending}</span> pending ·{' '}
          <span className="font-semibold text-foreground">{counts.done}</span> completed
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {list.map((a) => (
          <li
            key={a.id}
            className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-xs sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge a={a} />
                <span className="text-xs font-medium text-primary">{a.subject}</span>
              </div>
              <h3 className="text-base font-semibold leading-snug">{a.title}</h3>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                Due {a.due}
              </p>
            </div>
            {a.status === 'pending' ? (
              <Button onClick={() => submit(a.id)} className="sm:w-auto">
                <Upload aria-hidden="true" />
                Submit work
              </Button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                {a.status === 'graded' ? 'Reviewed' : pendingId === a.id ? 'Submitting…' : 'Received'}
              </span>
            )}
          </li>
        ))}
        {list.length === 0 && (
          <li className="rounded-2xl border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
            Nothing here — you&apos;re all caught up.
          </li>
        )}
      </ul>
    </div>
  )
}
