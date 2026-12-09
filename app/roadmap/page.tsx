import type { Metadata } from 'next'
import { RoadmapView } from '@/components/views/roadmap-view'
export const metadata: Metadata = { title: 'Career roadmap' }
export default function Page() { return <RoadmapView /> }
