'use client'

import { Search, SearchX, ExternalLink } from 'lucide-react'
import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { JobCard, JobCardSkeleton } from '@/components/job-card'
import { EmptyState, Notice, PageHeader } from '@/components/ui-kit'
import { useJobs } from '@/hooks/use-jobs'
import { actions, useAppState } from '@/lib/app-store'
import { cn } from '@/lib/utils'

const modes = ['All', 'Remote', 'Hybrid', 'On-site'] as const
const sorts = { career: 'Career fit', match: 'Skill match', newest: 'Newest', title: 'Title A–Z' } as const

export function JobsView() {
  const { jobs, isLoading, error, notice } = useJobs()
  const { profile } = useAppState()
  const [query, setQuery] = useState('')
  const [locationQuery, setLocationQuery] = useState(profile.location || 'India')
  useEffect(() => {
    setLocationQuery(profile.location || 'India')
  }, [profile.location])
  const [mode, setMode] = useState<(typeof modes)[number]>('All')
  const [type, setType] = useState('All')
  const [minMatch, setMinMatch] = useState(0)
  const [studentFriendly, setStudentFriendly] = useState(false)
  const [sort, setSort] = useState<keyof typeof sorts>('career')
  const deferredQuery = useDeferredValue(query)

  const types = useMemo(() => ['All', ...new Set(jobs.map((j) => j.type))], [jobs])

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    const loc = locationQuery.trim().toLowerCase()
    return jobs
      .filter((j) => mode === 'All' || j.mode === mode)
      .filter((j) => !profile.educationStream || j.careerFit > 0)
      .filter((j) => {
        if (!loc) return true
        if (j.location.toLowerCase().includes(loc)) return true
        if (loc === 'india') return /india|mumbai|pune|bangalore|bengaluru|hyderabad|delhi|gurgaon|gurugram|noida|chennai|kolkata|ahmedabad|jaipur|kochi|indore|lucknow|bhopal|chandigarh|coimbatore|vizag|surat|nagpur|nashik|patna|ranchi|dehradun|guwahati|mysore|mysuru|remote in india|india remote/i.test(j.location)
        return false
      })
      .filter((j) => type === 'All' || j.type === type)
      .filter((j) => j.match.score >= minMatch)
      .filter((j) => !studentFriendly || /intern|entry.level|junior|graduate|trainee|student|fresher/i.test(`${j.title} ${j.experience} ${j.type} ${j.description}`))
      .filter((j) => !q || [j.title, j.company, j.location, j.description, ...j.skills].some((v) => v.toLowerCase().includes(q)))
      .sort((a, b) => {
        if (sort === 'career') return b.careerFit - a.careerFit || b.match.score - a.match.score
        if (sort === 'match') return b.match.score - a.match.score
        if (sort === 'newest') return new Date(b.postedAt ?? 0).getTime() - new Date(a.postedAt ?? 0).getTime()
        return a.title.localeCompare(b.title)
      })
  }, [jobs, deferredQuery, locationQuery, mode, type, minMatch, studentFriendly, sort, profile.educationStream])

  return (
    <div>
      <PageHeader
        title="Find jobs"
        description="India-focused listings by default. Remote eligibility can vary—confirm on the original posting."
      />

      {notice && <Notice className="mb-4">{notice}</Notice>}

      <div className="mb-4 flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-3 sm:p-4">
        <label className="relative block">
          <span className="sr-only">Search jobs</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company, city or skill (e.g. Mumbai, Python)"
            className="h-11 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </label>
        <label className="relative block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Preferred job location</span>
          <select
            value={['Mumbai', 'Pune', 'Bengaluru', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Navi Mumbai', 'Thane', 'India', 'Remote'].includes(locationQuery) ? locationQuery : 'Other'}
            onChange={(e) => {
              const next = e.target.value === 'Other' ? '' : e.target.value
              setLocationQuery(next)
              if (next) actions.updateProfile({ location: next })
            }}
            className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
            <option value="Navi Mumbai">Navi Mumbai</option>
            <option value="Thane">Thane</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Delhi">Delhi NCR</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="India">Anywhere in India</option>
            <option value="Remote">Remote</option>
            <option value="Other">Other / type a city</option>
          </select>
          {locationQuery === '' || !['Mumbai', 'Pune', 'Bengaluru', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Navi Mumbai', 'Thane', 'India', 'Remote'].includes(locationQuery) ? (
            <input
              type="search"
              value={locationQuery}
              onChange={(e) => {
                setLocationQuery(e.target.value)
                actions.updateProfile({ location: e.target.value })
              }}
              placeholder="Enter city or region"
              className="mt-2 h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
            />
          ) : null}
        </label>
        <div className="flex flex-wrap gap-2">
        <a
          href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(query.trim() || 'internship')}&location=${encodeURIComponent(locationQuery.trim() || 'India')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-0 h-10 items-center justify-center gap-2 rounded-lg border px-3 text-center text-sm font-medium hover:bg-muted"
        >
          Search on LinkedIn <ExternalLink className="size-4" />
        </a>
        <a href={`https://www.naukri.com/${encodeURIComponent(query.trim() || 'internship').replace(/%20/g,'-')}-jobs-in-${encodeURIComponent(locationQuery.trim() || 'india').replace(/%20/g,'-')}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 self-start rounded-lg border px-3 text-sm font-medium hover:bg-muted">Search on Naukri <ExternalLink className="size-4" /></a>
        <a href={`https://in.indeed.com/jobs?q=${encodeURIComponent(query.trim() || 'internship')}&l=${encodeURIComponent(locationQuery.trim() || 'India')}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 self-start rounded-lg border px-3 text-sm font-medium hover:bg-muted">Search on Indeed <ExternalLink className="size-4" /></a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Work mode" className="flex gap-1 overflow-x-auto rounded-lg bg-muted p-1">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {m}
              </button>
            ))}
          </div>

          <Select label="Job type" value={type} onChange={setType} options={types.map((t) => [t, t === 'All' ? 'All types' : t])} />
          <Select
            label="Minimum match"
            value={String(minMatch)}
            onChange={(v) => setMinMatch(Number(v))}
            options={[
              ['0', 'Any match'],
              ['40', '40%+'],
              ['70', '70%+'],
            ]}
          />
          <Select
            label="Sort by"
            value={sort}
            onChange={(v) => setSort(v as keyof typeof sorts)}
            options={Object.entries(sorts)}
          />

          <label className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium">
            <input type="checkbox" checked={studentFriendly} onChange={(e) => setStudentFriendly(e.target.checked)} />
            Internships & entry-level
          </label>
        </div>
      </div>

      {profile.educationStream && <p className="mb-3 text-xs text-muted-foreground">Showing roles matched to your selected qualification: <strong>{profile.educationStream}</strong>. Change it in Profile.</p>}
      <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
        {isLoading ? 'Loading jobs…' : `${filtered.length} of ${jobs.length} jobs`}
      </p>

      {error ? (
        <EmptyState icon={<SearchX />} title="Couldn't load jobs" description="Please refresh the page and try again." />
      ) : isLoading ? (
        <div className="grid min-w-0 gap-3 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border bg-card p-5 text-center">
          <SearchX className="mx-auto mb-2 size-8 text-muted-foreground" />
          <h2 className="font-semibold">No jobs match these filters in the current feed</h2>
          <p className="mt-1 text-sm text-muted-foreground">JobAlign currently searches its loaded listings, not the entire internet. Try these live searches for your keyword and location:</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <a className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(query.trim() || 'internship')}&location=${encodeURIComponent(locationQuery.trim() || 'India')}`}>LinkedIn</a>
            <a className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted" target="_blank" rel="noopener noreferrer" href={`https://www.indeed.com/jobs?q=${encodeURIComponent(query.trim() || 'internship')}&l=${encodeURIComponent(locationQuery.trim() || 'India')}`}>Indeed</a>
            <a className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted" target="_blank" rel="noopener noreferrer" href={`https://internshala.com/internships/keywords-${encodeURIComponent(query.trim() || 'internship').replace(/%20/g,'-')}/`}>Internshala</a>
            <a className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/search?q=${encodeURIComponent(query.trim() + ' jobs ' + (locationQuery.trim() || 'India'))}`}>Google Jobs search</a>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: [string, string][]
}) {
  return (
    <label className="text-xs">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-lg border bg-background px-2.5 text-xs font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  )
}
