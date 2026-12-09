'use client'

import { BookOpen, ExternalLink, GraduationCap } from 'lucide-react'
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

export function LearningView() {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Government learning hub" description="Explore Indian digital learning platforms, e-books and skill-development resources." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {portals.map((portal) => (
          <article key={portal.name} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
            <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><GraduationCap className="size-5" /></span>
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{portal.group}</p>
              <h2 className="mt-1 font-semibold">{portal.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{portal.description}</p>
            </div>
            <a href={portal.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 self-start rounded-lg border px-3 text-sm font-medium hover:bg-muted">
              <BookOpen className="size-4" /> Visit portal <ExternalLink className="size-3.5" />
            </a>
          </article>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">These links open external websites. Course availability, eligibility and any certificate or examination fees are set by each platform.</p>
    </div>
  )
}
