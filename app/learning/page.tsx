import type { Metadata } from 'next'
import { LearningView } from '@/components/views/learning-view'

export const metadata: Metadata = { title: 'Government learning hub' }

export default function Page() {
  return <LearningView />
}
