import type { Metadata } from 'next'
import { PageHeader } from '@/components/portal/ui'
import { AssignmentsList } from '@/components/portal/assignments-list'
import { getSubmittedAssignmentIds } from '@/lib/session'

export const metadata: Metadata = { title: 'Assignments — Campus Portal' }

export default async function AssignmentsPage() {
  const submittedIds = await getSubmittedAssignmentIds()
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Assignments" description="Track deadlines, submit your work and view graded feedback." />
      <AssignmentsList submittedIds={submittedIds} />
    </div>
  )
}
