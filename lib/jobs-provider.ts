import 'server-only'
import { extractSkills } from './skills'
import type { Job, JobsResponse } from './types'

type ArbeitnowJob = {
  slug?: string; id?: number | string; title?: string; company_name?: string; location?: string
  remote?: boolean; url?: string; description?: string; tags?: string[]; job_types?: string[]
  created_at?: number | string
}
type RemoteOkJob = {
  id?: number | string; slug?: string; position?: string; company?: string; location?: string
  description?: string; tags?: string[]; url?: string; date?: string
  salary_min?: number | string; salary_max?: number | string
}
type JobicyJob = {
  id?: number | string; jobTitle?: string; companyName?: string; jobGeo?: string
  jobType?: string[] | string; jobLevel?: string[] | string; jobDescription?: string
  url?: string; pubDate?: string; salaryMin?: number; salaryMax?: number
  salaryCurrency?: string; skills?: string[]; industry?: string
}

const stripHtml = (s = '') =>
  s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()

const typeFrom = (raw: string[]) => {
  const text = raw.join(' ').toLowerCase()
  if (text.includes('intern')) return 'Internship'
  if (text.includes('part')) return 'Part-time'
  if (text.includes('contract') || text.includes('freelance')) return 'Contract'
  if (text.includes('temporary')) return 'Temporary'
  if (text.includes('full')) return 'Full-time'
  return 'Not specified'
}
const toIso = (date?: number | string) => {
  if (!date) return undefined
  const parsed = new Date(typeof date === 'number' ? date * 1000 : date)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString()
}

const salary = (min?: number | string, max?: number | string, currency = 'USD') => {
  const low = min ? Number(min).toLocaleString() : ''
  const high = max ? Number(max).toLocaleString() : ''
  return min || max ? `${currency} ${low}${max && min ? '–' : ''}${high}` : 'Not disclosed'
}

function normalizeSkills(tags: string[], text: string) {
  return [...new Set(extractSkills(`${tags.join(' ')} ${text}`))].slice(0, 12)
}

function mapArbeitnow(item: ArbeitnowJob): Job {
  const title = stripHtml(item.title || 'Untitled role')
  const description = stripHtml(item.description || '')
  const text = `${title} ${description} ${(item.tags ?? []).join(' ')}`
  const types = item.job_types ?? []
  return {
    id: `arbeitnow-${item.slug ?? item.id ?? item.url ?? title}`, title,
    company: item.company_name || 'Company not listed',
    location: item.location || (item.remote ? 'Remote' : 'Location not listed'),
    type: typeFrom([...types, title]), mode: item.remote ? 'Remote' : /hybrid/i.test(text) ? 'Hybrid' : 'Not specified',
    salary: 'Not disclosed', experience: 'See listing', skills: normalizeSkills(item.tags ?? [], text),
    description, url: item.url || 'https://www.arbeitnow.com/', source: 'Arbeitnow',
    postedAt: toIso(item.created_at),
  }
}
function mapRemoteOk(item: RemoteOkJob): Job {
  const title = stripHtml(item.position || 'Untitled role')
  const description = stripHtml(item.description || '')
  const tags = item.tags ?? []
  const text = `${title} ${description} ${tags.join(' ')}`
  const location = item.location?.trim() || 'Remote (location eligibility not specified)'
  return {
    id: `remoteok-${item.id ?? item.slug ?? title}`, title, company: item.company || 'Company not listed',
    location, type: typeFrom([...tags, title]), mode: 'Remote', salary: salary(item.salary_min, item.salary_max),
    experience: /intern|junior|entry.level|graduate|student/i.test(text) ? 'Entry-level friendly' : 'See listing',
    skills: normalizeSkills(tags, text), description, url: item.url || (item.slug ? `https://remoteok.com/remote-jobs/${item.slug}` : 'https://remoteok.com/'),
    source: 'Remote OK', postedAt: item.date,
  }
}
function mapJobicy(item: JobicyJob): Job {
  const title = stripHtml(item.jobTitle || 'Untitled role')
  const description = stripHtml(item.jobDescription || '')
  const tags = [...(Array.isArray(item.jobType) ? item.jobType : item.jobType ? [item.jobType] : []),
    ...(Array.isArray(item.jobLevel) ? item.jobLevel : item.jobLevel ? [item.jobLevel] : []), ...(item.skills ?? [])]
  const text = `${title} ${description} ${tags.join(' ')}`
  return {
    id: `jobicy-${item.id ?? title}`, title, company: item.companyName || 'Company not listed',
    location: item.jobGeo || 'Remote (location eligibility not specified)',
    type: typeFrom([...tags, title]), mode: 'Remote', salary: salary(item.salaryMin, item.salaryMax, item.salaryCurrency || 'USD'),
    experience: tags.some((t) => /intern|junior|entry|graduate/i.test(t)) || /intern|junior|entry.level|graduate|student|fresher/i.test(text) ? 'Entry-level friendly' : 'See listing',
    skills: normalizeSkills(tags, text), description, url: item.url || 'https://jobicy.com/',
    source: 'Jobicy', postedAt: item.pubDate,
  }
}

const INDIA_LOCATION_RE = /\\b(india|indian|mumbai|pune|bengaluru|bangalore|hyderabad|delhi|new delhi|gurugram|gurgaon|noida|greater noida|chennai|kolkata|ahmedabad|jaipur|kochi|indore|lucknow|bhopal|chandigarh|coimbatore|visakhapatnam|vizag|thiruvananthapuram|trivandrum|vadodara|surat|nagpur|nashik|patna|ranchi|dehradun|guwahati|mysuru|mysore|mangalore|manipal|remote in india|india remote)\\b/i

function isIndiaListing(job: Job) {
  return INDIA_LOCATION_RE.test(job.location)
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: 1800 }, headers: { Accept: 'application/json', 'User-Agent': 'JobAlign student project job search' } })
  if (!response.ok) throw new Error(`Feed returned ${response.status}`)
  return response.json() as Promise<T>
}

export async function getJobs(): Promise<JobsResponse> {
  const sources = await Promise.allSettled([
    fetchJson<{ data?: ArbeitnowJob[] }>('https://www.arbeitnow.com/api/job-board-api?page=1'),
    fetchJson<{ data?: ArbeitnowJob[] }>('https://www.arbeitnow.com/api/job-board-api?page=2'),
    fetchJson<{ data?: ArbeitnowJob[] }>('https://www.arbeitnow.com/api/job-board-api?page=3'),
    fetchJson<RemoteOkJob[]>('https://remoteok.com/api'),
    fetchJson<{ jobs?: JobicyJob[] }>('https://jobicy.com/api/v2/remote-jobs?count=50'),
    fetchJson<{ jobs?: JobicyJob[] }>('https://jobicy.com/api/v2/remote-jobs?count=50&geo=India'),
  ])
  const jobs: Job[] = []
  const failed: string[] = []
  for (const source of sources.slice(0, 3)) {
    if (source.status === 'fulfilled') jobs.push(...((source.value as { data?: ArbeitnowJob[] }).data ?? []).filter((j) => j.title && j.url).map(mapArbeitnow))
    else failed.push('Arbeitnow')
  }
  if (sources[3].status === 'fulfilled') jobs.push(...sources[3].value.filter((j) => j.position && j.url && j.id).map(mapRemoteOk))
  else failed.push('Remote OK')
  if (sources[4].status === 'fulfilled') jobs.push(...(sources[4].value.jobs ?? []).filter((j) => j.jobTitle && j.url).map(mapJobicy))
  else failed.push('Jobicy global')
  if (sources[5].status === 'fulfilled') jobs.push(...(sources[5].value.jobs ?? []).filter((j) => j.jobTitle && j.url).map(mapJobicy))
  else failed.push('Jobicy India')

  const indiaOnly = jobs.filter(isIndiaListing)
  const deduped = [...new Map<string, Job>(indiaOnly.map((job) => [`${job.title.toLowerCase()}|${job.company.toLowerCase()}`, job] as const)).values()]
  const notice = deduped.length
    ? `Aggregated India-only live listings from ${[...new Set(deduped.map((j) => j.source))].join(', ')}. Some sources may be temporarily unavailable: ${failed.length ? failed.join(', ') : 'none'}.`
    : 'Job feeds are temporarily unavailable. Please try again shortly.'
  return { provider: 'live', jobs: deduped, notice }
}
