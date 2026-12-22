'use server'

import { revalidatePath } from 'next/cache'
import { and, eq, ne } from 'drizzle-orm'
import { db } from '@/lib/db'
import { studentProfile } from '@/lib/db/schema'
import { requireUserId } from '@/lib/session'

export type ProfileState = { ok: boolean; message: string } | null

const fields = {
  rollNo: { max: 20, pattern: /^[A-Za-z0-9-]+$/ },
  program: { max: 80 },
  semester: { max: 30 },
  section: { max: 30 },
  phone: { max: 20, pattern: /^[+0-9 ()-]+$/ },
  dateOfBirth: { max: 10, pattern: /^\d{4}-\d{2}-\d{2}$/ },
  address: { max: 200 },
  guardian: { max: 80 },
  guardianPhone: { max: 20, pattern: /^[+0-9 ()-]+$/ },
} as const

type Field = keyof typeof fields

export async function updateProfile(_prev: ProfileState, formData: FormData): Promise<ProfileState> {
  const userId = await requireUserId()

  const values = {} as Record<Field, string | null>
  for (const key of Object.keys(fields) as Field[]) {
    const raw = formData.get(key)
    const value = typeof raw === 'string' ? raw.trim() : ''
    const rule = fields[key]
    if (value.length > rule.max) return { ok: false, message: 'One of the fields is too long.' }
    if (value && 'pattern' in rule && !rule.pattern.test(value)) {
      return { ok: false, message: `Please check the format of ${key === 'rollNo' ? 'your roll number' : 'the highlighted fields'}.` }
    }
    values[key] = value || null
  }
  if (values.rollNo) values.rollNo = values.rollNo.toUpperCase()

  if (values.rollNo) {
    const [taken] = await db
      .select({ userId: studentProfile.userId })
      .from(studentProfile)
      .where(and(eq(studentProfile.rollNo, values.rollNo), ne(studentProfile.userId, userId)))
      .limit(1)
    if (taken) return { ok: false, message: 'That roll number is already registered to another account.' }
  }

  await db
    .insert(studentProfile)
    .values({ userId, ...values })
    .onConflictDoUpdate({ target: studentProfile.userId, set: { ...values, updatedAt: new Date() } })

  revalidatePath('/', 'layout')
  return { ok: true, message: 'Profile saved.' }
}
