'use client'

import { useSyncExternalStore } from 'react'
import { getSupabaseBrowserClient } from './supabase/client'
import type { Job, Profile, ResumeRecord } from './types'

export type AppState = {
  profile: Profile
  isSampleProfile: boolean
  savedJobs: Job[]
  resume: ResumeRecord | null
}

const STORAGE_KEY = 'jobalign-local-state-v2'
const defaultState: AppState = {
  profile: { name: '', email: '', phone: '', headline: '', location: '', education: '', educationStream: '', careerInterests: [], experience: '', preferredRoles: '', skills: [] },
  isSampleProfile: false,
  savedJobs: [],
  resume: null,
}

let state: AppState = defaultState
let loaded = false
let activeUserId: string | null = null
let syncStarted = false
let remoteReady = false
const listeners = new Set<() => void>()

function storageKey() {
  return activeUserId ? `${STORAGE_KEY}:${activeUserId}` : STORAGE_KEY
}

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(storageKey())
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>
      state = {
        ...defaultState,
        ...parsed,
        profile: {
          ...defaultState.profile,
          ...(parsed.profile ?? {}),
          careerInterests: Array.isArray(parsed.profile?.careerInterests) ? parsed.profile.careerInterests : [],
        },
      }
    }
  } catch {
    state = defaultState
  }
}

function notify() {
  listeners.forEach((listener) => listener())
}

function persist() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(storageKey(), JSON.stringify(state))
  } catch {
    // Storage can be unavailable or full; authenticated data is also synced remotely.
  }
}

function setState(updater: (prev: AppState) => AppState) {
  load()
  state = updater(state)
  persist()
  notify()
  if (activeUserId && remoteReady) void syncCurrentState()
}

async function syncCurrentState() {
  const userId = activeUserId
  if (!userId) return
  const client = await getSupabaseBrowserClient()
  if (!client) return
  const { data: auth } = await client.auth.getUser()
  if (auth.user?.id !== userId) return

  const { profile, savedJobs } = state
  const { error: profileError } = await client.from('profiles').upsert({
    id: userId,
    full_name: profile.name || null,
    headline: profile.headline || null,
    location: profile.location || null,
    education: profile.education || null,
    education_stream: profile.educationStream || null,
    career_interests: profile.careerInterests,
    experience: profile.experience || null,
    preferred_roles: profile.preferredRoles || null,
    skills: profile.skills,
  }, { onConflict: 'id' })
  if (profileError) console.error('JobAlign profile sync failed:', profileError.message)

  const { error: deleteError } = await client.from('saved_jobs').delete().eq('user_id', userId)
  if (deleteError) {
    console.error('JobAlign saved jobs sync failed:', deleteError.message)
    return
  }
  if (savedJobs.length) {
    const { error } = await client.from('saved_jobs').upsert(
      savedJobs.map((job) => ({ user_id: userId, external_job_id: job.id, job_data: job })),
      { onConflict: 'user_id,external_job_id' },
    )
    if (error) console.error('JobAlign saved jobs sync failed:', error.message)
  }
}

async function loadRemoteUser(userId: string) {
  const client = await getSupabaseBrowserClient()
  if (!client) return
  const [{ data: profile }, { data: saved }] = await Promise.all([
    client.from('profiles').select('*').eq('id', userId).maybeSingle(),
    client.from('saved_jobs').select('job_data').eq('user_id', userId),
  ])
  if (activeUserId !== userId) return

  const base = { ...defaultState, ...state }
  state = {
    ...base,
    profile: profile ? {
      ...base.profile,
      name: profile.full_name ?? '',
      headline: profile.headline ?? '',
      location: profile.location ?? '',
      education: profile.education ?? '',
      educationStream: profile.education_stream ?? '',
      careerInterests: profile.career_interests ?? [],
      experience: profile.experience ?? '',
      preferredRoles: profile.preferred_roles ?? '',
      skills: profile.skills ?? [],
    } : base.profile,
    savedJobs: (saved ?? []).map((row: { job_data: Job }) => row.job_data),
  }
  remoteReady = true
  persist()
  notify()
  if (!profile) void syncCurrentState()
}

function startAuthSync() {
  if (syncStarted || typeof window === 'undefined') return
  syncStarted = true
  void getSupabaseBrowserClient().then(async (client) => {
    if (!client) return
    const { data } = await client.auth.getUser()
    const nextUserId = data.user?.id ?? null
    if (nextUserId) {
      activeUserId = nextUserId
      loaded = false
      state = defaultState
      load()
      await loadRemoteUser(nextUserId)
    }
    client.auth.onAuthStateChange((_event, session) => {
      const nextId = session?.user?.id ?? null
      if (nextId === activeUserId) return
      activeUserId = nextId
      remoteReady = false
      loaded = false
      state = defaultState
      load()
      notify()
      if (nextId) void loadRemoteUser(nextId)
    })
  })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useAppState() {
  startAuthSync()
  return useSyncExternalStore(
    subscribe,
    () => { load(); return state },
    () => defaultState,
  )
}

export const actions = {
  updateProfile(patch: Partial<Profile>) {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch }, isSampleProfile: false }))
  },
  setResume(resume: ResumeRecord) {
    setState((s) => ({ ...s, resume }))
  },
  clearResume() {
    setState((s) => ({ ...s, resume: null }))
  },
  toggleSaved(job: Job) {
    setState((s) => {
      const exists = s.savedJobs.some((j) => j.id === job.id)
      return { ...s, savedJobs: exists ? s.savedJobs.filter((j) => j.id !== job.id) : [job, ...s.savedJobs] }
    })
  },
  resetDemo() {
    setState(() => defaultState)
  },
}
