import type { Metadata } from 'next'
import { PageHeader } from '@/components/portal/ui'
import { AssignmentsList } from '@/components/portal/assignments-list'

export const metadata: Metadata = { title: 'Assignments — Campus Portal' }

export default function AssignmentsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Assignments" description="Track deadlines, submit your work and view graded feedback." />
      <AssignmentsList />
    </div>
  )
}
