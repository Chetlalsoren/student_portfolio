'use client'

import { useActionState, useEffect, useState } from 'react'
import { Pencil, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { updateProfile, type ProfileState } from '@/app/actions/profile'
import type { StudentProfile } from '@/lib/db/schema'
import { Card, CardHeader } from './ui'

const inputClass =
  'h-10 w-full rounded-lg border bg-card px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring'

type FieldDef = {
  name: keyof Omit<StudentProfile, 'userId' | 'createdAt' | 'updatedAt'>
  label: string
  placeholder?: string
  type?: string
  maxLength: number
  wide?: boolean
}

const fieldDefs: FieldDef[] = [
  { name: 'rollNo', label: 'Roll number', placeholder: 'CS21B047', maxLength: 20 },
  { name: 'program', label: 'Program', placeholder: 'B.Tech Computer Science', maxLength: 80 },
  { name: 'semester', label: 'Semester', placeholder: 'Semester 6', maxLength: 30 },
  { name: 'section', label: 'Section', placeholder: 'Section B', maxLength: 30 },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210', maxLength: 20 },
  { name: 'dateOfBirth', label: 'Date of birth', type: 'date', maxLength: 10 },
  { name: 'guardian', label: 'Guardian name', maxLength: 80 },
  { name: 'guardianPhone', label: 'Guardian phone', type: 'tel', maxLength: 20 },
  { name: 'address', label: 'Address', maxLength: 200, wide: true },
]

export function ProfileForm({ profile, startOpen }: { profile: StudentProfile | null; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen)
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, null)

  useEffect(() => {
    if (state?.ok) setOpen(false)
  }, [state])

  if (!open) {
    return (
      <div className="flex items-center gap-3">
        {state?.ok && (
          <p role="status" className="text-sm font-medium text-success">
            {state.message}
          </p>
        )}
        <Button onClick={() => setOpen(true)}>
          <Pencil aria-hidden="true" />
          Edit details
        </Button>
      </div>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader title="Edit your details" />
      <form action={action} className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {fieldDefs.map((f) => (
            <div key={f.name} className={f.wide ? 'flex flex-col gap-1.5 sm:col-span-2' : 'flex flex-col gap-1.5'}>
              <label htmlFor={f.name} className="text-xs font-medium text-muted-foreground">
                {f.label}
              </label>
              <input
                id={f.name}
                name={f.name}
                type={f.type ?? 'text'}
                defaultValue={profile?.[f.name] ?? ''}
                placeholder={f.placeholder}
                maxLength={f.maxLength}
                className={inputClass}
              />
            </div>
          ))}
        </div>
        {state && !state.ok && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {state.message}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>
            <X aria-hidden="true" />
            Cancel
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? 'Saving…' : 'Save details'}
          </Button>
        </div>
      </form>
    </Card>
  )
}
