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
type Youth4workJob = {
  id?: number | string; title?: string; company?: string; city?: string; type?: string;
  experienceYears?: string; skills?: string; posted?: string; url?: string; salaryLakhsPerYear?: string | number;
  summary?: string; description?: string;
}

type AdzunaJob = {
  id?: number | string; title?: string; description?: string; redirect_url?: string
  created?: string; company?: { display_name?: string }; location?: { display_name?: string }
  salary_min?: number; salary_max?: number; contract_type?: string; contract_time?: string
}
type JoobleJob = {
  id?: string; title?: string; company?: string; location?: string; type?: string
  snippet?: string; link?: string; updated?: string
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
  const ignored = /^(remote|hybrid|on.?site|full.?time|part.?time|contract|temporary|intern(ship)?|entry.?level|junior|senior|mid.?level|graduate|fresher)$/i
  const providerTags = tags.map((tag) => stripHtml(tag).trim()).filter((tag) => tag.length > 1 && !ignored.test(tag))
  return [...new Set([...providerTags, ...extractSkills(`${tags.join(' ')} ${text}`)])].slice(0, 15)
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
function mapYouth4work(item: Youth4workJob): Job {
  const title = stripHtml(item.title || 'Untitled role')
  const location = item.city?.trim() || 'India'
  const skills = typeof item.skills === 'string' ? item.skills.split(/[,;|]/).map(s => s.trim()).filter(Boolean) : []
  const description = stripHtml(item.summary || item.description || '')
  const jobType = (item.type || '').toLowerCase()
  const type = jobType.includes('intern') ? 'Internship' : jobType.includes('part') ? 'Part-time' : jobType.includes('remote') || jobType.includes('work-from-home') ? 'Remote' : jobType.includes('full') ? 'Full-time' : 'Not specified'
  const salaryText = item.salaryLakhsPerYear ? `₹${item.salaryLakhsPerYear} lakh/year` : 'Not disclosed'
  return {
    id: `youth4work-${item.id ?? title}`, title, company: item.company || 'Company not listed',
    location: /work.from.home|remote/i.test(jobType) ? `Remote - India` : `${location}, India`,
    type, mode: /work.from.home|remote/i.test(jobType) ? 'Remote' : 'Not specified',
    salary: salaryText, experience: item.experienceYears || 'See listing',
    skills: normalizeSkills(skills, `${title} ${description}`), description: [description, skills.length ? `Skills: ${skills.join(', ')}` : ''].filter(Boolean).join(' '),
    url: item.url || 'https://www.youth4work.com/jobs', source: 'Youth4work',
    postedAt: item.posted,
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


function mapAdzuna(item: AdzunaJob, country: string): Job {
  const title = stripHtml(item.title || 'Untitled role')
  const description = stripHtml(item.description || '')
  const location = item.location?.display_name || country.toUpperCase()
  const tags = [item.contract_type || '', item.contract_time || ''].filter(Boolean)
  const text = `${title} ${description} ${tags.join(' ')}`
  return {
    id: `adzuna-${country}-${item.id ?? title}`,
    title,
    company: item.company?.display_name || 'Company not listed',
    location,
    type: typeFrom([...tags, title]),
    mode: /remote/i.test(`${location} ${description}`) ? 'Remote' : /hybrid/i.test(description) ? 'Hybrid' : 'Not specified',
    salary: salary(item.salary_min, item.salary_max, ({ in: 'INR', us: 'USD', gb: 'GBP', ca: 'CAD', au: 'AUD' } as Record<string, string>)[country] || 'USD'),
    experience: /intern|junior|entry.level|graduate|student|fresher/i.test(text) ? 'Entry-level friendly' : 'See listing',
    skills: normalizeSkills(tags, text),
    description,
    url: item.redirect_url || 'https://www.adzuna.com/',
    source: 'Adzuna',
    postedAt: item.created,
  }
}
function mapJooble(item: JoobleJob): Job {
  const title = stripHtml(item.title || 'Untitled role')
  const description = stripHtml(item.snippet || '')
  const text = `${title} ${description} ${item.type || ''}`
  return {
    id: `jooble-${item.id ?? item.link ?? title}`,
    title,
    company: item.company || 'Company not listed',
    location: item.location || 'Location not specified',
    type: typeFrom([item.type || '', title]),
    mode: /remote/i.test(`${item.location || ''} ${description}`) ? 'Remote' : 'Not specified',
    salary: 'Not disclosed',
    experience: /intern|junior|entry.level|graduate|student|fresher/i.test(text) ? 'Entry-level friendly' : 'See listing',
    skills: normalizeSkills([], text),
    description,
    url: item.link || 'https://jooble.org/',
    source: 'Jooble',
    postedAt: item.updated,
  }
}

const INDIA_LOCATION_RE = /\b(india|indian|pan india|mumbai|pune|bengaluru|bangalore|hyderabad|delhi|new delhi|gurugram|gurgaon|noida|greater noida|chennai|kolkata|ahmedabad|jaipur|kochi|indore|lucknow|bhopal|chandigarh|coimbatore|visakhapatnam|vizag|thiruvananthapuram|trivandrum|vadodara|surat|nagpur|nashik|patna|ranchi|dehradun|guwahati|mysuru|mysore|mangalore|manipal|remote in india|india remote|remote - india)\b/i

function isIndiaListing(job: Job) {
  return INDIA_LOCATION_RE.test(job.location)
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: 1800 }, headers: { Accept: 'application/json', 'User-Agent': 'JobAlign student project job search' } })
  if (!response.ok) throw new Error(`Feed returned ${response.status}`)
  return response.json() as Promise<T>
}

export async function getJobs(): Promise<JobsResponse> {
  const youthSearch = (query: string, page: number) =>
    fetch('https://mcp.youth4work.com/api/v1/public/tools/search_jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...(query ? { query } : {}), page }),
      next: { revalidate: 900 },
    }).then(async (r) => {
      if (!r.ok) throw new Error(`Youth4work returned ${r.status}`)
      return r.json() as Promise<{ results?: Youth4workJob[]; hasMore?: boolean; page?: number }>
    })

  // Collect multiple India-wide keyword pools and pages; cached per request for 15 minutes.
  // This expands coverage, but each pool overlaps and is deduplicated below.
  const searchPools = [
    { query: '', pages: 1 },
    { query: 'intern', pages: 5 },
    { query: 'developer', pages: 5 },
    { query: 'marketing', pages: 5 },
    { query: 'data', pages: 5 },
    { query: 'fresher', pages: 5 },
    { query: 'sales', pages: 5 },
  ]
  const youthRequests = searchPools.flatMap(({ query, pages }) =>
    Array.from({ length: pages }, (_, i) => youthSearch(query, i + 1))
  )
  const adzunaMarkets = ['in', 'us', 'gb', 'ca', 'au']
  const adzunaRequests = process.env.ADZUNA_APP_ID && process.env.ADZUNA_APP_KEY
    ? adzunaMarkets.map(async (country) => {
        const params = new URLSearchParams({
          app_id: process.env.ADZUNA_APP_ID!,
          app_key: process.env.ADZUNA_APP_KEY!,
          results_per_page: '50',
          what: 'jobs',
          'content-type': 'application/json',
        })
        return { country, data: await fetchJson<{ results?: AdzunaJob[] }>(
          `https://api.adzuna.com/v1/api/jobs/${country}/search/1?${params.toString()}`,
        ) }
      })
    : []
  const joobleRequest = process.env.JOOBLE_IN_API_KEY
    ? fetch('https://in.jooble.org/api/' + encodeURIComponent(process.env.JOOBLE_IN_API_KEY), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ keywords: 'jobs', location: 'India', ResultOnPage: 50 }),
        next: { revalidate: 1800 },
      }).then(async (response) => {
        if (!response.ok) throw new Error(`Jooble returned ${response.status}`)
        return response.json() as Promise<{ jobs?: JoobleJob[] }>
      })
    : Promise.resolve(null)

  const sources = await Promise.allSettled([
    ...youthRequests,
    fetchJson<RemoteOkJob[]>('https://remoteok.com/api'),
    fetchJson<{ data?: ArbeitnowJob[] }>('https://www.arbeitnow.com/api/job-board-api'),
    fetchJson<{ jobs?: JobicyJob[] }>('https://jobicy.com/api/v2/remote-jobs?count=50'),
    ...adzunaRequests,
    joobleRequest,
  ])
  const jobs: Job[] = []
  const failed: string[] = []
  for (const source of sources.slice(0, youthRequests.length)) {
    if (source.status === 'fulfilled') {
      jobs.push(...(source.value.results ?? []).filter((j) => j.title && j.url).map(mapYouth4work))
    } else failed.push('Youth4work India')
  }

  const remoteSource = sources[youthRequests.length]
  if (remoteSource.status === 'fulfilled') {
    jobs.push(...remoteSource.value.filter((j) => j.position && j.url && j.id).map(mapRemoteOk))
  } else failed.push('Remote OK')

  const arbeitnowSource = sources[youthRequests.length + 1]
  if (arbeitnowSource.status === 'fulfilled') {
    jobs.push(...(arbeitnowSource.value.data ?? []).filter((j) => j.title && j.url).map(mapArbeitnow))
  } else failed.push('Arbeitnow')

  const jobicySource = sources[youthRequests.length + 2]
  if (jobicySource.status === 'fulfilled') {
    jobs.push(...(jobicySource.value.jobs ?? []).filter((j) => j.jobTitle && j.url).map(mapJobicy))
  } else failed.push('Jobicy')

  const adzunaStart = youthRequests.length + 3
  for (let index = 0; index < adzunaRequests.length; index += 1) {
    const result = sources[adzunaStart + index]
    if (result.status === 'fulfilled') {
      const value = result.value as { country: string; data: { results?: AdzunaJob[] } }
      jobs.push(...(value.data.results ?? []).filter((job) => job.title && job.redirect_url).map((job) => mapAdzuna(job, value.country)))
    } else failed.push('Adzuna')
  }

  const joobleResult = sources[adzunaStart + adzunaRequests.length]
  if (joobleResult?.status === 'fulfilled' && joobleResult.value) {
    jobs.push(...((joobleResult.value as { jobs?: JoobleJob[] }).jobs ?? []).filter((job) => job.title && job.link).map(mapJooble))
  } else if (joobleResult?.status === 'rejected') failed.push('Jooble')

  // Keep both Indian and international results. Each record retains the
  // provider label and original listing URL for source transparency.
  const deduped = [...new Map<string, Job>(jobs.map((job) => [
    `${job.title.toLowerCase()}|${job.company.toLowerCase()}|${job.location.toLowerCase()}`,
    job,
  ] as const)).values()]
  const notice = deduped.length
    ? `Loaded ${deduped.length} unique India and international listings. Some feeds may be unavailable: ${failed.length ? [...new Set(failed)].join(', ') : 'none'}.`
    : failed.length
      ? `Job feeds failed to respond (${[...new Set(failed)].join(', ')}). Please retry shortly.`
      : 'The job feeds returned no listings this time. Try refreshing shortly.'
  return { provider: 'live', jobs: deduped, notice }
}
