import 'server-only'
import { extractSkills } from './skills'
import type { Job, JobsResponse } from './types'

type ArbeitnowJob = {
  slug?: string
  id?: number | string
  title?: string
  company_name?: string
  location?: string
  remote?: boolean
  url?: string
  description?: string
  tags?: string[]
  job_types?: string[]
  created_at?: number | string
}

const stripHtml = (s = '') =>
  s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

function mapJob(item: ArbeitnowJob): Job {
  const title = stripHtml(item.title || 'Untitled role')
  const description = stripHtml(item.description || '')
  const text = `${title} ${description} ${(item.tags ?? []).join(' ')}`
  const jobTypes = (item.job_types ?? []).map((v) => v.toLowerCase())
  const type = jobTypes.some((v) => v.includes('intern')) ? 'Internship'
    : jobTypes.some((v) => v.includes('part')) ? 'Part-time'
    : jobTypes.some((v) => v.includes('contract')) ? 'Contract'
    : 'Full-time'

  return {
    id: `arbeitnow-${item.slug ?? item.id ?? item.url ?? title}`,
    title,
    company: item.company_name || 'Company not listed',
    location: item.location || (item.remote ? 'Remote' : 'Location not listed'),
    type,
    mode: item.remote ? 'Remote' : /hybrid/i.test(text) ? 'Hybrid' : 'Not specified',
    salary: 'Not disclosed',
    experience: 'See listing',
    skills: [...new Set([...(item.tags ?? []), ...extractSkills(text)])].slice(0, 12),
    description,
    url: item.url || 'https://www.arbeitnow.com/',
    source: 'arbeitnow',
    postedAt: item.created_at ? new Date(typeof item.created_at === 'number' ? item.created_at * 1000 : item.created_at).toISOString() : undefined,
  }
}

export async function getJobs(): Promise<JobsResponse> {
  try {
    const res = await fetch('https://www.arbeitnow.com/api/job-board-api', {
      next: { revalidate: 1800 },
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) throw new Error(`Job provider responded with ${res.status}`)
    const data = (await res.json()) as { data?: ArbeitnowJob[] }
    const jobs = (data.data ?? []).filter((item) => item.title && item.url).map(mapJob)
    if (!jobs.length) throw new Error('No job listings returned')
    return {
      provider: 'arbeitnow',
      jobs,
      notice: 'Live listings from Arbeitnow. Salary information may not be provided by the source.',
    }
  } catch (error) {
    console.error('[jobs] Live job source failed:', error)
    return {
      provider: 'arbeitnow',
      jobs: [],
      notice: 'Live listings are temporarily unavailable. Please try again shortly.',
    }
  }
}
