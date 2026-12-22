'use server'

import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { assignmentSubmission } from '@/lib/db/schema'
import { assignments } from '@/lib/data'
import { requireUserId } from '@/lib/session'

export async function submitAssignment(assignmentId: string) {
  const userId = await requireUserId()
  const assignment = assignments.find((a) => a.id === assignmentId)
  if (!assignment || assignment.status !== 'pending') {
    return { ok: false as const, message: 'This assignment is not open for submission.' }
  }

  await db.insert(assignmentSubmission).values({ userId, assignmentId }).onConflictDoNothing()

  revalidatePath('/assignments')
  revalidatePath('/')
  return { ok: true as const }
}
