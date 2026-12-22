import type { Metadata } from 'next'
import { PageHeader } from '@/components/portal/ui'
import { NotesBrowser } from '@/components/portal/notes-browser'

export const metadata: Metadata = { title: 'Subject Notes — Campus Portal' }

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Subject Notes" description="Lecture notes, slides and handouts shared by your faculty." />
      <NotesBrowser />
    </div>
  )
}
