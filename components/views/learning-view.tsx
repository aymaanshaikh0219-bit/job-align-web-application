'use client'

import { BookOpen, ExternalLink, GraduationCap, BriefcaseBusiness, Code2, Calculator, Users } from 'lucide-react'
import Link from 'next/link'
import { useAppState } from '@/lib/app-store'
import { PageHeader } from '@/components/ui-kit'

const portals = [
  { name: 'SWAYAM', group: 'Online courses', description: 'Online courses from Indian institutions across school, undergraduate and postgraduate levels.', url: 'https://swayam.gov.in/' },
  { name: 'ePathshala', group: 'Textbooks & e-books', description: 'NCERT digital textbooks and learning resources.', url: 'https://epathshala.nic.in/' },
  { name: 'National Digital Library of India', group: 'E-books & library', description: 'Discover books, study material, articles and other digital learning resources.', url: 'https://ndl.iitkgp.ac.in/' },
  { name: 'eGyanKosh', group: 'Open learning material', description: 'IGNOU digital repository of course material and learning resources.', url: 'https://egyankosh.ac.in/' },
  { name: 'DIKSHA', group: 'School learning', description: 'Digital learning resources, courses and content for students and educators.', url: 'https://diksha.gov.in/' },
  { name: 'Skill India Digital Hub', group: 'Skills & vocational learning', description: 'Explore skill-development courses, training and career-oriented learning.', url: 'https://skillindiadigital.gov.in/' },
  { name: 'e-PG Pathshala', group: 'Higher education', description: 'Postgraduate e-content across a range of subjects.', url: 'https://epgp.inflibnet.ac.in/' },
]

const skillTracks = [
  { title: 'Excel & data basics', description: 'Spreadsheets, formulas and presenting data.', url: 'https://support.microsoft.com/en-us/excel', icon: Calculator },
  { title: 'Programming foundations', description: 'Start with programming concepts and practical coding.', url: 'https://swayam.gov.in/', icon: Code2 },
  { title: 'Communication & teamwork', description: 'Build workplace communication and collaboration.', url: 'https://swayam.gov.in/', icon: Users },
  { title: 'Business & marketing', description: 'Explore business, management and digital marketing topics.', url: 'https://skillindiadigital.gov.in/', icon: BriefcaseBusiness },
]
const pathways = [
  { degree: 'BMS / BBA', roles: 'HR, marketing, operations, business development', skills: 'Excel, communication, recruitment basics, project coordination' },
  { degree: 'BCom', roles: 'Accounts, finance operations, audit support, banking', skills: 'Excel, accounting, bookkeeping, financial literacy' },
  { degree: 'BSc IT / BCA', roles: 'IT support, web development, software and data roles', skills: 'Programming, SQL, networking, Git and problem-solving' },
  { degree: 'BA', roles: 'Content, communications, research, education and HR', skills: 'Writing, research, communication and digital tools' },
  { degree: 'BSc', roles: 'Laboratory, research, quality and science support', skills: 'Research methods, statistics, lab fundamentals and reporting' },
]

export function LearningView() {
  const { profile } = useAppState()
  const stream = profile.educationStream.toLowerCase()
  const relevantPath = pathways.find((path) => path.degree.toLowerCase().split(' / ').some((degree) => stream.includes(degree)) || (path.degree === 'BSc IT / BCA' && (stream.includes('bca') || stream.includes('bsc it'))))
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Learning hub" description="Connect career goals with practical skills, qualification pathways and trusted learning resources." />
      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="font-semibold">Career skills library</h2>
        <p className="mt-1 text-sm text-muted-foreground">Explore practical learning topics that appear across entry-level roles.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {skillTracks.map((track) => (
            <a key={track.title} href={track.url} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-start gap-3 rounded-lg border p-3 hover:bg-muted/50">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><track.icon className="size-4" /></span>
              <span className="min-w-0"><strong className="block text-sm">{track.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{track.description}</span></span>
              <ExternalLink className="ml-auto size-3.5 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </div>
      </section>
      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="font-semibold">Career pathways by qualification</h2>
        <p className="mt-1 text-sm text-muted-foreground">Examples to explore, not guaranteed job outcomes or eligibility advice.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {pathways.map((path) => (
            <article key={path.degree} className={`min-w-0 rounded-lg border p-3 ${relevantPath?.degree === path.degree ? 'border-primary/50 bg-primary/5' : ''}`}>
              <h3 className="text-sm font-semibold">{path.degree}</h3>
              <p className="mt-1 text-xs text-muted-foreground"><strong className="text-foreground">Possible roles:</strong> {path.roles}</p>
              <p className="mt-1 text-xs text-muted-foreground"><strong className="text-foreground">Useful skills:</strong> {path.skills}</p>
            </article>
          ))}
        </div>
        <Link href="/roadmap" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Build my career roadmap <ExternalLink className="size-3.5" /></Link>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Government learning platforms</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {portals.map((portal) => (
            <article key={portal.name} className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4">
              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><GraduationCap className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{portal.group}</p>
                <h3 className="mt-1 font-semibold">{portal.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{portal.description}</p>
              </div>
              <a href={portal.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 self-start rounded-lg border px-3 text-sm font-medium hover:bg-muted">
                <BookOpen className="size-4" /> Visit portal <ExternalLink className="size-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>
      <p className="text-xs text-muted-foreground">External links open the provider's website. Check course eligibility, fees, schedules and certificate conditions with the provider.</p>
    </div>
  )
}
