import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthShell } from '@/components/auth/auth-shell'
import { getSession } from '@/lib/session'

export const metadata: Metadata = { title: 'Create account — Campus Portal' }

export default async function SignUpPage() {
  const session = await getSession()
  if (session?.user) redirect('/')
  return (
    <AuthShell
      title="Create your account"
      description="Register once, then add your roll number and program details from your profile."
    >
      <AuthForm mode="sign-up" />
    </AuthShell>
  )
}
