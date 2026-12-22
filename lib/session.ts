import { cache } from 'react'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { assignmentSubmission, studentProfile } from '@/lib/db/schema'

export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }))

export async function requireUserId() {
  const session = await getSession()
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

function initialsOf(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('') || '?'
  )
}

export const getStudent = cache(async () => {
  const session = await getSession()
  if (!session?.user) redirect('/sign-in')

  const [profile] = await db
    .select()
    .from(studentProfile)
    .where(eq(studentProfile.userId, session.user.id))
    .limit(1)

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    initials: initialsOf(session.user.name),
    profile: profile ?? null,
  }
})

export type Student = Awaited<ReturnType<typeof getStudent>>

export const getSubmittedAssignmentIds = cache(async () => {
  const userId = await requireUserId()
  const rows = await db
    .select({ assignmentId: assignmentSubmission.assignmentId })
    .from(assignmentSubmission)
    .where(eq(assignmentSubmission.userId, userId))
  return rows.map((r) => r.assignmentId)
})
