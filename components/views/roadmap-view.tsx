'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, PageHeader } from '@/components/ui-kit'
import { actions, useAppState } from '@/lib/app-store'

const roadmaps: Record<string, { intro: string; steps: { title: string; detail: string; href: string; label: string }[] }> = {
  'HR professional': { intro: 'A practical starting route into human resources and people operations.', steps: [
    { title: 'Understand HR fundamentals', detail: 'Explore recruitment, onboarding, employee relations and HR operations.', href: 'https://swayam.gov.in/', label: 'Explore courses' },
    { title: 'Build practical skills', detail: 'Practise Excel, professional communication and HR documentation.', href: 'https://support.microsoft.com/en-us/excel', label: 'Learn Excel' },
    { title: 'Complete relevant learning', detail: 'Choose a suitable course and check its syllabus, cost and certificate conditions.', href: 'https://swayam.gov.in/', label: 'Find learning' },
    { title: 'Prepare your resume', detail: 'Highlight projects, volunteering, event coordination and relevant coursework.', href: '/resume', label: 'Review resume' },
    { title: 'Explore internships', detail: 'Search for HR intern, recruitment coordinator and people operations trainee roles.', href: '/jobs', label: 'Find opportunities' },
  ] },
  'Software developer': { intro: 'A practical route to building a foundation for junior software roles.', steps: [
    { title: 'Learn programming foundations', detail: 'Choose one language and practise core programming concepts.', href: 'https://www.swayam.gov.in/', label: 'Explore courses' },
    { title: 'Build web and database skills', detail: 'Learn HTML, CSS, JavaScript and SQL through small exercises.', href: 'https://developer.mozilla.org/en-US/docs/Learn', label: 'Start learning' },
    { title: 'Create small projects', detail: 'Build a portfolio with clear readmes and explain what you contributed.', href: 'https://skills.github.com/', label: 'Learn GitHub' },
    { title: 'Prepare your resume', detail: 'Show projects, tools, coursework and practical outcomes honestly.', href: '/resume', label: 'Review resume' },
    { title: 'Explore entry-level roles', detail: 'Look for internships and junior roles that match your current skills.', href: '/jobs', label: 'Find opportunities' },
  ] },
  'Digital marketer': { intro: 'A starting route into content, social media and digital marketing roles.', steps: [
    { title: 'Learn marketing fundamentals', detail: 'Understand audiences, positioning, channels and campaign goals.', href: 'https://swayam.gov.in/', label: 'Explore courses' },
    { title: 'Practise content and SEO', detail: 'Create sample content and learn how search engines discover pages.', href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', label: 'Learn SEO' },
    { title: 'Understand analytics', detail: 'Learn spreadsheets and basic campaign measurement.', href: 'https://skillshop.withgoogle.com/', label: 'Explore Skillshop' },
    { title: 'Build a small portfolio', detail: 'Document a campaign concept, content calendar or volunteer project.', href: '/resume', label: 'Prepare resume' },
    { title: 'Find internships', detail: 'Search for marketing, content and social media internships.', href: '/jobs', label: 'Find opportunities' },
  ] },
  'Accountant': { intro: 'A starting route into accounts and finance support roles.', steps: [
    { title: 'Build accounting foundations', detail: 'Review bookkeeping, accounting principles and financial statements.', href: 'https://egyankosh.ac.in/', label: 'Explore material' },
    { title: 'Practise Excel', detail: 'Work with formulas, tables and basic reporting.', href: 'https://support.microsoft.com/en-us/excel', label: 'Learn Excel' },
    { title: 'Understand finance tools', detail: 'Explore accounting software concepts and careful record keeping.', href: 'https://swayam.gov.in/', label: 'Find courses' },
    { title: 'Prepare your resume', detail: 'Show relevant coursework, projects and practical experience.', href: '/resume', label: 'Review resume' },
    { title: 'Explore junior roles', detail: 'Look for accounts assistant, audit support and finance operations roles.', href: '/jobs', label: 'Find opportunities' },
  ] },
}
const goals = Object.keys(roadmaps)

export function RoadmapView() {
  const { profile } = useAppState()
  const initial = profile.preferredRoles.split(',')[0]?.trim()
  const degreeDefault = /bsc\\s*it|bca|computer/i.test(profile.educationStream) ? 'Software developer' : /bcom|commerce/i.test(profile.educationStream) ? 'Accountant' : /bms|bba|management/i.test(profile.educationStream) ? 'HR professional' : 'HR professional'
  const [goal, setGoal] = useState(goals.includes(initial) ? initial : degreeDefault)
  const roadmap = roadmaps[goal]
  return <div className="flex flex-col gap-5">
    <PageHeader title="Your career roadmap" description="A practical sequence of learning, preparation and job exploration. Your path can change as you learn." />
    <Card>
      <label className="block text-sm font-medium">Choose a career goal
        <select value={goal} onChange={(e) => { setGoal(e.target.value); actions.updateProfile({ preferredRoles: e.target.value }) }} className="mt-2 h-11 w-full rounded-lg border bg-background px-3 sm:max-w-md">
          {goals.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <p className="mt-3 text-sm text-muted-foreground">{roadmap.intro}</p>
    </Card>
    <div className="grid gap-3">
      {roadmap.steps.map((step, index) => <Card key={step.title} className="flex min-w-0 items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{index + 1}</span>
        <div className="min-w-0 flex-1"><h2 className="font-semibold">{step.title}</h2><p className="mt-1 text-sm text-muted-foreground">{step.detail}</p><Link href={step.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">{step.label} <ArrowRight className="size-4" /></Link></div>
      </Card>)}
    </div>
    <p className="text-xs text-muted-foreground">Roadmaps are general guidance, not a promise of employment or a substitute for checking each course's eligibility, cost and recognition.</p>
  </div>
}
