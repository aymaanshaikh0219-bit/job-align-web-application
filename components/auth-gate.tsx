'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

export function AuthGate() {
  const pathname = usePathname()
  const [checking, setChecking] = useState(true)
  const [supabase, setSupabase] = useState<Awaited<ReturnType<typeof getSupabaseBrowserClient>>>(null)
  const [signedIn, setSignedIn] = useState(false)
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (pathname === '/auth') {
      setChecking(false)
      return
    }
    let active = true
    let unsubscribe: (() => void) | undefined
    getSupabaseBrowserClient().then(async (client) => {
      if (!active) return
      setSupabase(client)
      if (!client) {
        setChecking(false)
        return
      }
      const { data } = await client.auth.getSession()
      if (!active) return
      setSignedIn(Boolean(data.session))
      setChecking(false)
      const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
        if (active) setSignedIn(Boolean(session))
      })
      unsubscribe = () => listener.subscription.unsubscribe()
    })
    return () => {
      active = false
      unsubscribe?.()
    }
  }, [pathname])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) return
    setBusy(true)
    setMessage('')
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + '/' },
        })
        if (error) throw error
        if (data.session) setSignedIn(true)
        else setMessage('Account created! Check your email for the confirmation link, then come back and sign in.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        setSignedIn(true)
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (pathname === '/auth' || checking || signedIn) return null

  return (
    <div className="fixed inset-0 z-[100000] flex items-center justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-md">
      <section role="dialog" aria-modal="true" aria-labelledby="jobalign-auth-title" className="my-auto w-full max-w-md rounded-2xl border bg-card p-6 shadow-2xl sm:p-8">
        <p className="text-sm font-semibold text-primary">Welcome to JobAlign</p>
        <h2 id="jobalign-auth-title" className="mt-2 text-2xl font-semibold tracking-tight">
          {mode === 'signin' ? 'Log in to continue' : 'Create your account'}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to keep your profile and saved jobs connected across visits.
        </p>
        {!supabase ? (
          <p className="mt-6 rounded-lg border bg-muted p-4 text-sm">
            Account services are unavailable right now. Please refresh in a moment.
          </p>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 rounded-lg bg-muted p-1">
              <button type="button" onClick={() => { setMode('signin'); setMessage('') }} className={`rounded-md py-2 text-sm font-medium ${mode === 'signin' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>Log in</button>
              <button type="button" onClick={() => { setMode('signup'); setMessage('') }} className={`rounded-md py-2 text-sm font-medium ${mode === 'signup' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>Create account</button>
            </div>
            <form onSubmit={submit} className="mt-5 space-y-4">
              <label className="block text-sm font-medium">Email
                <input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-lg border bg-background px-3" />
              </label>
              <label className="block text-sm font-medium">Password
                <input required minLength={mode === 'signup' ? 12 : 1} pattern={mode === 'signup' ? '(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{12,}' : undefined} title={mode === 'signup' ? 'Use at least 12 characters with uppercase, lowercase, and a number.' : undefined} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-lg border bg-background px-3" />
                {mode === 'signup' && <span className="mt-1 block text-xs text-muted-foreground">For new accounts, use 12+ characters with uppercase and lowercase letters and at least one number. Existing passwords still work for login.</span>}
              </label>
              <button disabled={busy} className="h-11 w-full rounded-lg bg-primary px-4 font-semibold text-primary-foreground disabled:opacity-60">
                {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Log in'}
              </button>
            </form>
          </>
        )}
        {message && <p role="status" className="mt-4 rounded-lg border bg-muted p-3 text-sm">{message}</p>}
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Your password is securely handled by Supabase Authentication. Never share your password or secret keys.
        </p>
      </section>
    </div>
  )
}
