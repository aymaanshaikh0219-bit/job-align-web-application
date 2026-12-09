'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

export default function AuthPage() {
  const [supabase, setSupabase] = useState<Awaited<ReturnType<typeof getSupabaseBrowserClient>>>(null)
  const [configLoading, setConfigLoading] = useState(true)
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [signedInEmail, setSignedInEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswordChange, setShowPasswordChange] = useState(false)

  useEffect(() => {
    let active = true
    let unsubscribe: (() => void) | undefined

    getSupabaseBrowserClient().then((client) => {
      if (!active) return
      setSupabase(client)
      setConfigLoading(false)
      if (!client) return

      client.auth.getUser().then(({ data }) => {
        if (active) setSignedInEmail(data.user?.email ?? '')
      })
      const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
        if (active) setSignedInEmail(session?.user?.email ?? '')
      })
      unsubscribe = () => listener.subscription.unsubscribe()
    })

    return () => {
      active = false
      unsubscribe?.()
    }
  }, [])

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
          options: { emailRedirectTo: window.location.origin + '/auth' },
        })
        if (error) throw error
        setMessage(data.session
          ? 'Your account is ready. You are signed in.'
          : 'Account created. Check your email for the confirmation link, then return here to sign in.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        setMessage('You are signed in. Your JobAlign account is connected.')
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function sendPasswordReset() {
    if (!supabase || !email.trim()) {
      setMessage('Enter your email address first, then choose Forgot password.')
      return
    }
    setBusy(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin + '/auth' })
    setBusy(false)
    setMessage(error?.message ?? 'Password reset link sent. Check your email.')
  }

  async function changePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) return
    if (newPassword.length < 8) {
      setMessage('Choose a password with at least 8 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setMessage('The new passwords do not match.')
      return
    }
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setBusy(false)
    setMessage(error?.message ?? 'Your password has been updated.')
    if (!error) {
      setNewPassword('')
      setConfirmPassword('')
      setShowPasswordChange(false)
    }
  }

  async function signOut() {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    setMessage(error?.message ?? 'You have been signed out.')
    setSignedInEmail('')
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10">
      <section className="w-full rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <Link href="/" className="text-sm font-medium text-primary hover:underline">← Back to JobAlign</Link>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Your JobAlign account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in or create an account to get started.</p>

        {configLoading ? (
          <p className="mt-6 rounded-lg border bg-muted p-4 text-sm">Connecting to account services…</p>
        ) : !supabase ? (
          <div className="mt-6 rounded-lg border border-warning/40 bg-warning/10 p-4 text-sm">
            <p className="font-semibold">Supabase setup needed</p>
            <p className="mt-1">Add SUPABASE_URL and SUPABASE_ANON_KEY to your Vercel project’s Environment Variables, then redeploy.</p>
          </div>
        ) : signedInEmail ? (
          <div className="mt-6 space-y-4">
            <p className="rounded-lg bg-success/10 p-3 text-sm">Signed in as <strong>{signedInEmail}</strong>.</p>
            {!showPasswordChange ? (
              <button type="button" onClick={() => { setShowPasswordChange(true); setMessage('') }} className="h-11 w-full rounded-lg border font-medium hover:bg-muted">Change password</button>
            ) : (
              <form onSubmit={changePassword} className="space-y-3 rounded-lg border p-3">
                <label className="block text-sm font-medium">New password
                  <input required minLength={8} type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mt-1 h-10 w-full rounded-lg border bg-background px-3" />
                </label>
                <label className="block text-sm font-medium">Confirm new password
                  <input required minLength={8} type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1 h-10 w-full rounded-lg border bg-background px-3" />
                </label>
                <button disabled={busy} className="h-10 w-full rounded-lg bg-primary font-semibold text-primary-foreground">{busy ? 'Updating…' : 'Update password'}</button>
                <button type="button" onClick={() => setShowPasswordChange(false)} className="h-9 w-full rounded-lg border text-sm">Cancel</button>
              </form>
            )}
            <button onClick={signOut} className="h-11 w-full rounded-lg border font-medium hover:bg-muted">Sign out</button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 rounded-lg bg-muted p-1">
              <button type="button" onClick={() => { setMode('signin'); setMessage('') }} className={`rounded-md py-2 text-sm font-medium ${mode === 'signin' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>Sign in</button>
              <button type="button" onClick={() => { setMode('signup'); setMessage('') }} className={`rounded-md py-2 text-sm font-medium ${mode === 'signup' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>Create account</button>
            </div>
            <form onSubmit={submit} className="mt-5 space-y-4">
              <label className="block text-sm font-medium">Email
                <input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-lg border bg-background px-3" />
              </label>
              <label className="block text-sm font-medium">Password
                <input required minLength={8} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-lg border bg-background px-3" />
                {mode === 'signup' && <span className="mt-1 block text-xs text-muted-foreground">Use at least 8 characters.</span>}
              </label>
              {mode === 'signin' && <button type="button" disabled={busy} onClick={sendPasswordReset} className="text-sm font-medium text-primary hover:underline">Forgot password?</button>}
              <button disabled={busy} className="h-11 w-full rounded-lg bg-primary px-4 font-semibold text-primary-foreground disabled:opacity-60">{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}</button>
            </form>
          </>
        )}
        {message && <p role="status" className="mt-4 rounded-lg border bg-muted p-3 text-sm">{message}</p>}
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Your password is handled by Supabase Authentication. Never share your password or secret keys with anyone.</p>
      </section>
    </main>
  )
}
