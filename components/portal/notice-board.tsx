'use client'

import { useState } from 'react'
import { Pin } from 'lucide-react'
import { notices, type Notice } from '@/lib/data'
import { FilterPills, Badge } from './ui'

const categories = ['All', 'Academic', 'Exam', 'Placement', 'Event', 'General'] as const
type Category = (typeof categories)[number]

const tone: Record<Notice['category'], 'blue' | 'red' | 'green' | 'amber' | 'gray'> = {
  Academic: 'blue',
  Exam: 'red',
  Placement: 'green',
  Event: 'amber',
  General: 'gray',
}

export function NoticeBoard() {
  const [cat, setCat] = useState<Category>('All')
  const list = notices.filter((n) => cat === 'All' || n.category === cat)

  return (
    <div className="flex flex-col gap-5">
      <FilterPills label="Filter notices" options={categories} value={cat} onChange={setCat} />
      <ul className="flex flex-col gap-4">
        {list.map((n) => (
          <li key={n.id}>
            <article className="flex flex-col gap-3 rounded-2xl border bg-card p-5 shadow-xs md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={tone[n.category]}>{n.category}</Badge>
                {n.important && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-destructive">
                    <Pin className="size-3.5" aria-hidden="true" />
                    Important
                  </span>
                )}
                <time className="ml-auto text-xs text-muted-foreground">{n.date}</time>
              </div>
              <h2 className="text-lg font-semibold leading-snug text-balance">{n.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{n.body}</p>
              <p className="border-t pt-3 text-xs font-medium text-foreground">{n.author}</p>
            </article>
          </li>
        ))}
        {list.length === 0 && (
          <li className="rounded-2xl border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
            No notices in this category.
          </li>
        )}
      </ul>
    </div>
  )
}
