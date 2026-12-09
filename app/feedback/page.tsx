import type { Metadata } from 'next'
import { FeedbackRating } from '@/components/feedback-rating'

export const metadata: Metadata = { title: 'Feedback' }

export default function Page() {
  return <div className="mx-auto max-w-2xl"><FeedbackRating /></div>
}
