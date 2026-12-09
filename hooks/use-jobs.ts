'use client'

import { useMemo } from 'react'
import useSWR from 'swr'
import { useAppState } from '@/lib/app-store'
import { matchJob, type JobMatch } from '@/lib/skills'
import type { Job, JobsResponse } from '@/lib/types'

const fetcher = (url: string) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error('Failed to load jobs')
    return r.json() as Promise<JobsResponse>
  })

export type MatchedJob = Job & { match: JobMatch; careerFit: number }

const STREAM_TERMS: Record<string, string[]> = {
  'bsc it': ['software', 'developer', 'programming', 'information technology', 'it support', 'web', 'database', 'network', 'cloud', 'cybersecurity', 'data'],
  'bsc computer science': ['software', 'developer', 'programming', 'computer science', 'database', 'network', 'cloud', 'cybersecurity', 'data'],
  'bca': ['software', 'developer', 'programming', 'web', 'database', 'network', 'it support', 'cloud'],
  'btech computer': ['software', 'developer', 'programming', 'computer', 'network', 'cloud', 'cybersecurity'],
  'bms': ['management', 'human resources', 'hr', 'marketing', 'sales', 'operations', 'business development', 'administration', 'event'],
  'bachelor of management studies': ['management', 'human resources', 'hr', 'marketing', 'sales', 'operations', 'business development', 'administration'],
  'bcom': ['accounting', 'accounts', 'finance', 'audit', 'tax', 'banking', 'bookkeeping', 'financial analyst'],
  'bba': ['business', 'management', 'marketing', 'hr', 'sales', 'operations', 'business development'],
  'management': ['management', 'human resources', 'hr', 'marketing', 'sales', 'operations', 'business development', 'administration', 'event'],
  'bba': ['business', 'management', 'marketing', 'hr', 'sales', 'operations', 'business development'],
  'business': ['business', 'management', 'marketing', 'hr', 'sales', 'operations', 'business development'],
  'bcom': ['accounting', 'accounts', 'finance', 'audit', 'tax', 'banking', 'bookkeeping', 'financial analyst'],
  'commerce': ['accounting', 'accounts', 'finance', 'audit', 'tax', 'banking', 'bookkeeping', 'financial analyst'],
  'ba': ['content', 'communications', 'teaching', 'research', 'human resources', 'hr', 'social work', 'legal'],
  'arts': ['content', 'communications', 'teaching', 'research', 'human resources', 'hr', 'social work', 'legal'],
  'bsc': ['science', 'laboratory', 'lab', 'research', 'quality', 'data', 'healthcare'],
  'science': ['science', 'laboratory', 'lab', 'research', 'quality', 'data', 'healthcare'],
  'healthcare': ['healthcare', 'medical', 'clinical', 'hospital', 'patient', 'pharmacy'],
  'medicine': ['healthcare', 'medical', 'clinical', 'hospital', 'patient', 'pharmacy'],
  'law': ['legal', 'lawyer', 'compliance', 'paralegal', 'policy', 'research'],
  'engineering': ['engineer', 'engineering', 'cad', 'mechanical', 'electrical', 'civil', 'design'],
  'agriculture': ['agriculture', 'agronomy', 'crop', 'soil', 'farm', 'food science'],
  'hospitality': ['hospitality', 'hotel', 'tourism', 'event', 'guest relations', 'front office'],
  'trades': ['technician', 'maintenance', 'electrician', 'plumbing', 'welding', 'carpentry'],
}

function careerFitFor(job: Job, educationStream: string, interests: string[]) {
  const text = [job.title, job.company, job.description, job.location, ...job.skills].join(' ').toLowerCase()
  const stream = educationStream.toLowerCase()
  const key = Object.keys(STREAM_TERMS).find((candidate) => stream.includes(candidate))
  const streamTerms = key ? STREAM_TERMS[key] : []
  const matchesTerm = (term: string) => term === 'hr'
    ? /(^|[^a-z0-9])hr([^a-z0-9]|$)/i.test(text)
    : text.includes(term)
  const streamHits = streamTerms.filter(matchesTerm).length
  const interestTerms = interests.map((value) => value.trim().toLowerCase()).filter(Boolean)
  const interestHits = interestTerms.filter(matchesTerm).length
  if (!streamTerms.length && !interestTerms.length) return 0
  const streamScore = streamTerms.length && streamHits ? Math.min(60, streamHits * 20) : 0
  const interestScore = interestTerms.length ? Math.min(40, interestHits * 20) : 0
  return Math.min(100, streamScore + interestScore)
}

export function useJobs() {
  const { data, error, isLoading } = useSWR('/api/jobs', fetcher, { revalidateOnFocus: false })
  const { profile } = useAppState()

  const jobs = useMemo<MatchedJob[]>(
    () => (data?.jobs ?? []).map((job) => ({ ...job, match: matchJob(job, profile.skills), careerFit: careerFitFor(job, profile.educationStream, profile.careerInterests) })),
    [data, profile.skills, profile.educationStream, profile.careerInterests],
  )

  return {
    jobs,
    provider: data?.provider ?? 'live',
    notice: data?.notice,
    isLoading,
    error,
  }
}
