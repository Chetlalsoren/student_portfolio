import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthShell } from '@/components/auth/auth-shell'
import { getSession } from '@/lib/session'

export const metadata: Metadata = { title: 'Sign in — Campus Portal' }

export default async function SignInPage() {
  const session = await getSession()
  if (session?.user) redirect('/')
  return (
    <AuthShell title="Welcome back" description="Sign in with your college email to open your student workspace.">
      <AuthForm mode="sign-in" />
    </AuthShell>
  )
}
