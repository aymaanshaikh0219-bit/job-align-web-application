'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, PageHeader } from '@/components/ui-kit'
import { actions, useAppState } from '@/lib/app-store'


function buildRoadmap(intro: string, learn: string, skills: string, practice: string, roles: string) {
  return { intro, steps: [
    { title: 'Understand the field', detail: learn, href: 'https://swayam.gov.in/', label: 'Explore courses' },
    { title: 'Build the core skills', detail: skills, href: 'https://skillindiadigital.gov.in/', label: 'Explore skill learning' },
    { title: 'Practise with a project', detail: practice, href: 'https://ndl.iitkgp.ac.in/', label: 'Find study resources' },
    { title: 'Prepare your profile', detail: 'Show relevant coursework, projects, volunteering and skills honestly. Include evidence of what you personally did.', href: '/resume', label: 'Review resume' },
    { title: 'Explore entry-level opportunities', detail: `Possible starting points: ${roles} Check each listing's qualification, location and experience requirements.`, href: '/jobs', label: 'Find opportunities' },
  ] }
}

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

  'Business analyst': buildRoadmap('A route into business analysis, process improvement and reporting.', 'Learn how organisations document requirements, map processes and define useful measures.', 'Excel, data interpretation, presentation and basic SQL.', 'Create a sample process map and a short report using a small public dataset.', 'Business analyst intern, operations analyst and reporting assistant.'),
  'Data analyst': buildRoadmap('A beginner-friendly route into entry-level data analysis.', 'Build foundations in spreadsheets, statistics and asking clear questions of data.', 'Excel, SQL, data visualisation and basic statistics.', 'Analyse a small public dataset and explain three findings with charts.', 'Data analyst intern, MIS executive and reporting analyst.'),
  'UI/UX designer': buildRoadmap('A practical route into user interface and user experience design.', 'Study user needs, accessibility, information architecture and design fundamentals.', 'Wireframing, prototyping, visual hierarchy and usability testing.', 'Redesign one simple app flow and document the problem, process and decisions.', 'UI/UX design intern, junior product designer and UX researcher assistant.'),
  'Graphic designer': buildRoadmap('A route into visual communication and graphic design.', 'Learn layout, typography, colour, composition and how to interpret a design brief.', 'Design fundamentals, image editing, vector tools and portfolio presentation.', 'Create a small portfolio with social graphics, a poster and a simple brand concept.', 'Graphic design intern, visual design assistant and junior designer.'),
  'Content writer': buildRoadmap('A route into content writing, editing and communications.', 'Practise clear writing for different audiences, formats and purposes.', 'Research, editing, grammar, SEO basics and content planning.', 'Create three writing samples and show the audience and purpose of each.', 'Content writer intern, copywriting assistant and editorial trainee.'),
  'Sales and business development': buildRoadmap('A route into customer-facing sales and business development roles.', 'Understand customer needs, product value, ethical selling and follow-up.', 'Communication, presentation, CRM basics, research and negotiation.', 'Prepare a sample product pitch and a customer follow-up plan.', 'Sales intern, business development trainee and customer success associate.'),
  'Operations coordinator': buildRoadmap('A route into operations, coordination and process support.', 'Learn how teams plan work, track tasks, document processes and solve routine issues.', 'Excel, communication, scheduling, documentation and problem-solving.', 'Create a sample event or project plan with a timeline, checklist and simple tracker.', 'Operations intern, operations coordinator and process assistant.'),
  'Project coordinator': buildRoadmap('A route into project coordination and delivery support.', 'Understand project scope, milestones, responsibilities, risks and status updates.', 'Planning, spreadsheets, collaboration tools, documentation and communication.', 'Plan a small project and create a timeline, task board and weekly status note.', 'Project coordinator intern, PMO assistant and project support trainee.'),
  'Banking and financial services': buildRoadmap('A route into entry-level banking and financial services support.', 'Build financial literacy and understand customer service, banking products and responsible handling of information.', 'Excel, numerical reasoning, communication, documentation and basic finance.', 'Prepare a simple budget analysis and practise explaining financial concepts clearly.', 'Banking operations trainee, customer service associate and finance operations assistant.'),
  'Finance analyst': buildRoadmap('A route into junior finance and reporting roles.', 'Learn financial statements, budgeting, variance analysis and how businesses use financial information.', 'Excel, accounting fundamentals, data interpretation and presentation.', 'Create a simple budget-versus-actual report using sample figures.', 'Finance intern, junior financial analyst and MIS reporting assistant.'),
  'Teacher and educator': buildRoadmap('A route into teaching support, tutoring and education roles.', 'Explore subject knowledge, lesson planning, inclusive learning and assessment basics.', 'Communication, lesson design, digital learning tools and classroom support.', 'Create a short lesson plan and a learning activity for a topic you know well.', 'Teaching assistant, tutor and education programme assistant.'),
  'Cybersecurity analyst': buildRoadmap('A foundation pathway towards entry-level cybersecurity learning and roles.', 'Learn networking, operating system basics, security principles and responsible digital safety.', 'Networking, Linux basics, security fundamentals and clear incident documentation.', 'Complete beginner-level, legal learning labs and document the concepts you learn.', 'Security operations intern and IT support roles with security exposure.'),
  'IT support specialist': buildRoadmap('A route into technical support and IT operations.', 'Understand computer hardware, operating systems, networks and structured troubleshooting.', 'Windows or Linux basics, networking, customer support and ticket documentation.', 'Write a troubleshooting guide for a common, harmless computer issue.', 'IT support intern, service desk analyst and technical support associate.'),
  'Healthcare administration': buildRoadmap('A route into healthcare administration and non-clinical support roles.', 'Learn healthcare operations, patient communication, records handling and privacy responsibilities.', 'Communication, scheduling, spreadsheets, documentation and confidentiality.', 'Create a sample appointment workflow and a privacy-aware administrative checklist.', 'Healthcare administration assistant, clinic coordinator and hospital operations trainee.'),
  'Civil engineering technician': buildRoadmap('A route into civil engineering support and site coordination roles.', 'Strengthen engineering fundamentals, technical drawing and construction safety awareness.', 'CAD fundamentals, measurement, Excel, technical documentation and teamwork.', 'Prepare a simple drawing or project report as permitted by your course and skill level.', 'Civil engineering intern, site coordinator trainee and drafting assistant.'),
  'Mechanical engineering technician': buildRoadmap('A route into mechanical engineering support and production roles.', 'Review mechanical fundamentals, materials, manufacturing processes and workplace safety.', 'CAD basics, measurement, quality checks, Excel and technical documentation.', 'Document a course project with drawings, methods and results you can explain.', 'Mechanical engineering intern, production trainee and quality assistant.'),
  'Entrepreneurship': buildRoadmap('A route to exploring and validating a small business idea responsibly.', 'Identify a real customer problem and research who experiences it and what alternatives exist.', 'Customer interviews, budgeting, communication, marketing and basic operations.', 'Create a one-page business concept and test assumptions with feedback from trusted people.', 'Student entrepreneur programmes, incubator opportunities and business project experience.'),

}
const goals = Object.keys(roadmaps)

export function RoadmapView() {
  const { profile } = useAppState()
  const initial = profile.preferredRoles.split(',')[0]?.trim()
  const degreeDefault = /bsc\s*it|bca|computer/i.test(profile.educationStream) ? 'Software developer' : /bcom|commerce/i.test(profile.educationStream) ? 'Accountant' : /bms|bba|management/i.test(profile.educationStream) ? 'HR professional' : 'HR professional'
  const [goal, setGoal] = useState(goals.includes(initial) ? initial : degreeDefault)
  const roadmap = roadmaps[goal]
  return <div className="flex flex-col gap-5">
    <PageHeader title="Your career roadmap" description="A practical sequence of learning, preparation and job exploration. Your path can change as you learn." />
    <Card>
      <label className="block text-sm font-medium">Choose a career goal
        <select value={goal} onChange={(e) => { setGoal(e.target.value); actions.updateProfile({ preferredRoles: e.target.value }) }} className="mt-2 h-11 w-full rounded-lg border bg-background px-3 sm:max-w-md">
          {['Business & management', 'Technology & data', 'Creative & communication', 'Finance & services', 'Education & healthcare', 'Engineering & entrepreneurship'].map((group) => { const grouped = goals.filter((item) => group === 'Business & management' ? ['HR professional','Business analyst','Sales and business development','Operations coordinator','Project coordinator'].includes(item) : group === 'Technology & data' ? ['Software developer','Data analyst','Cybersecurity analyst','IT support specialist'].includes(item) : group === 'Creative & communication' ? ['Digital marketer','UI/UX designer','Graphic designer','Content writer'].includes(item) : group === 'Finance & services' ? ['Accountant','Banking and financial services','Finance analyst'].includes(item) : group === 'Education & healthcare' ? ['Teacher and educator','Healthcare administration'].includes(item) : ['Civil engineering technician','Mechanical engineering technician','Entrepreneurship'].includes(item)); return <optgroup key={group} label={group}>{grouped.map((item) => <option key={item} value={item}>{item}</option>)}</optgroup> })}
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
