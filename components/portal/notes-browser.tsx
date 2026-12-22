'use client'

import { useMemo, useState } from 'react'
import { Download, FileText, Presentation, FileType, Search } from 'lucide-react'
import { notes, subjects, type Note } from '@/lib/data'
import { FilterPills, Badge } from './ui'

const typeIcon: Record<Note['type'], typeof FileText> = {
  PDF: FileText,
  Slides: Presentation,
  Doc: FileType,
}

const options: string[] = ['All subjects', ...subjects.map((s) => s.name)]

export function NotesBrowser() {
  const [subject, setSubject] = useState<string>('All subjects')
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () =>
      notes.filter(
        (n) =>
          (subject === 'All subjects' || n.subject === subject) &&
          n.title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [subject, query],
  )

  return (
    <div className="flex flex-col gap-5">
      <label className="relative max-w-md">
        <span className="sr-only">Search notes</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by topic…"
          className="h-10 w-full rounded-lg border bg-card pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </label>
      <FilterPills label="Filter by subject" options={options} value={subject} onChange={setSubject} />

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
          No notes match your search.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((n) => {
            const Icon = typeIcon[n.type]
            return (
              <li key={n.id} className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-xs transition hover:border-primary/40 hover:shadow-md">
                <div className="flex items-start gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold leading-snug">{n.title}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{n.subject}</p>
                  </div>
                  <Badge tone="gray">{n.type}</Badge>
                </div>
                <div className="mt-auto flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                  <span>
                    {n.uploadedBy} · {n.pages} pages · {n.date}
                  </span>
                  <button
                    type="button"
                    className="rounded-md p-1.5 text-primary hover:bg-secondary"
                    aria-label={`Download ${n.title}`}
                  >
                    <Download className="size-4" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
