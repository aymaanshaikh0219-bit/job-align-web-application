import type { Metadata } from 'next'
import { SettingsView } from '@/components/views/settings-view'

export const metadata: Metadata = { title: 'Settings & status' }

export default function Page() {
  return <SettingsView liveJobs />
}
