'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'

type Mode = 'sign-in' | 'sign-up'

const inputClass =
  'h-11 w-full rounded-lg border bg-card px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring'

function Field({
  id,
  label,
  ...props
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input id={id} name={id} className={inputClass} required {...props} />
    </div>
  )
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const isSignUp = mode === 'sign-up'

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '').trim()
    setError(null)

    startTransition(async () => {
      const { error } = isSignUp
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password })
      if (error) {
        console.error('Auth failed:', error.code)
        setError(
          isSignUp
            ? 'We couldn’t create your account. Check your details and try again.'
            : 'Incorrect email or password.',
        )
        return
      }
      router.push(isSignUp ? '/profile?welcome=1' : '/')
      router.refresh()
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      {isSignUp && (
        <Field id="name" label="Full name" autoComplete="name" placeholder="Aarav Sharma" maxLength={80} />
      )}
      <Field
        id="email"
        label="College email"
        type="email"
        autoComplete="email"
        placeholder="you@college.edu"
      />
      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete={isSignUp ? 'new-password' : 'current-password'}
        minLength={8}
        placeholder={isSignUp ? 'At least 8 characters' : '••••••••'}
      />

      {error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="mt-1 w-full">
        {pending ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {isSignUp ? 'Already registered? ' : 'New to Campus Portal? '}
        <Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-semibold text-primary hover:underline">
          {isSignUp ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}
