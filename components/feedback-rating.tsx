'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { Card } from '@/components/ui-kit'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

export function FeedbackRating() {
  const [rating, setRating] = useState(0)
  const [feature, setFeature] = useState('Job recommendations')
  const [comments, setComments] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (rating < 1) {
      setStatus('Please choose a rating from 1 to 5.')
      return
    }
    setBusy(true)
    setStatus('')
    try {
      const client = await getSupabaseBrowserClient()
      if (!client) throw new Error('Account services are unavailable. Please try again later.')
      const { data: { user }, error: userError } = await client.auth.getUser()
      if (userError || !user) throw new Error('Please log in before submitting feedback.')
      const { error } = await client.from('app_feedback').insert({
        user_id: user.id,
        rating,
        feature,
        comments: comments.trim() || null,
      })
      if (error) throw error
      setStatus('Thank you! Your feedback has been submitted.')
      setRating(0)
      setComments('')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Could not submit feedback. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card>
      <h2 className="font-semibold">Rate your JobAlign experience</h2>
      <p className="mt-1 text-sm text-muted-foreground">Help us understand how useful each feature is. Your feedback helps us improve the app.</p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <fieldset>
          <legend className="mb-2 text-sm font-medium">How satisfied are you?</legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Satisfaction rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button key={value} type="button" aria-label={`${value} out of 5 stars`} aria-pressed={rating === value} onClick={() => setRating(value)}
                className={`grid size-10 place-items-center rounded-lg border ${rating >= value ? 'border-primary/40 bg-primary/10 text-primary' : 'hover:bg-muted text-muted-foreground'}`}>
                <Star className="size-5" fill={rating >= value ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">1 = Not satisfied · 5 = Very satisfied</p>
        </fieldset>
        <label className="text-sm font-medium">Which feature are you rating?
          <select value={feature} onChange={(event) => setFeature(event.target.value)} className="mt-1 h-10 w-full rounded-lg border bg-background px-3 font-normal">
            {['Job recommendations','Job listing accuracy','Skill gap analysis','Resume upload','Profile and career interests','Login and account','Overall app experience'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Any suggestions? (optional)
          <textarea value={comments} onChange={(event) => setComments(event.target.value.slice(0, 1000))} rows={3} placeholder="Tell us what worked or what we should improve…" className="mt-1 w-full rounded-lg border bg-background p-3 font-normal" />
        </label>
        <button type="submit" disabled={busy} className="h-10 w-fit rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60">
          {busy ? 'Submitting…' : 'Submit feedback'}
        </button>
        {status && <p role="status" className="text-sm text-muted-foreground">{status}</p>}
      </form>
    </Card>
  )
}
