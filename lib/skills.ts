import type { Job } from './types'

export type SkillInfo = {
  name: string
  category: 'Development' | 'Data' | 'Design' | 'Cloud' | 'Professional' | 'Business' | 'Finance' | 'Healthcare' | 'Education' | 'Engineering' | 'Marketing' | 'Hospitality' | 'Law' | 'Science' | 'Creative' | 'Trades' | 'Agriculture' | 'Logistics' | 'Public Service'
  resource: string
  aliases?: string[]
}

export const skillCatalog: SkillInfo[] = [
  { name: 'HTML', category: 'Development', resource: 'https://developer.mozilla.org/en-US/docs/Learn/HTML', aliases: ['html5'] },
  { name: 'CSS', category: 'Development', resource: 'https://developer.mozilla.org/en-US/docs/Learn/CSS', aliases: ['css3'] },
  { name: 'JavaScript', category: 'Development', resource: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', aliases: ['js', 'es6'] },
  { name: 'TypeScript', category: 'Development', resource: 'https://www.typescriptlang.org/docs/handbook/intro.html', aliases: ['ts'] },
  { name: 'React', category: 'Development', resource: 'https://react.dev/learn', aliases: ['react.js', 'reactjs'] },
  { name: 'Next.js', category: 'Development', resource: 'https://nextjs.org/learn', aliases: ['nextjs'] },
  { name: 'Tailwind CSS', category: 'Development', resource: 'https://tailwindcss.com/docs', aliases: ['tailwind'] },
  { name: 'Node.js', category: 'Development', resource: 'https://nodejs.org/en/learn', aliases: ['node', 'nodejs'] },
  { name: 'REST APIs', category: 'Development', resource: 'https://developer.mozilla.org/en-US/docs/Glossary/REST', aliases: ['rest api', 'rest', 'restful'] },
  { name: 'Python', category: 'Development', resource: 'https://docs.python.org/3/tutorial/' },
  { name: 'Django', category: 'Development', resource: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/' },
  { name: 'Java', category: 'Development', resource: 'https://dev.java/learn/', aliases: ['core java'] },
  { name: 'C++', category: 'Development', resource: 'https://www.learncpp.com/', aliases: ['cpp'] },
  { name: 'Git', category: 'Development', resource: 'https://skills.github.com/', aliases: ['github', 'version control'] },
  { name: 'Testing', category: 'Development', resource: 'https://testing-library.com/docs/', aliases: ['unit testing', 'jest'] },
  { name: 'SQL', category: 'Data', resource: 'https://sqlbolt.com/', aliases: ['mysql', 'postgresql', 'postgres'] },
  { name: 'Excel', category: 'Data', resource: 'https://support.microsoft.com/en-us/excel', aliases: ['ms excel', 'microsoft excel'] },
  { name: 'Power BI', category: 'Data', resource: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi/', aliases: ['powerbi'] },
  { name: 'Statistics', category: 'Data', resource: 'https://www.khanacademy.org/math/statistics-probability' },
  { name: 'Pandas', category: 'Data', resource: 'https://pandas.pydata.org/docs/getting_started/index.html' },
  { name: 'Machine Learning', category: 'Data', resource: 'https://developers.google.com/machine-learning/crash-course', aliases: ['ml'] },
  { name: 'Figma', category: 'Design', resource: 'https://help.figma.com/hc/en-us' },
  { name: 'UI Design', category: 'Design', resource: 'https://www.interaction-design.org/literature/topics/ui-design', aliases: ['user interface design'] },
  { name: 'Wireframing', category: 'Design', resource: 'https://www.nngroup.com/articles/wireflows/', aliases: ['wireframes'] },
  { name: 'Prototyping', category: 'Design', resource: 'https://help.figma.com/hc/en-us/articles/360040314193', aliases: ['prototypes'] },
  { name: 'User Research', category: 'Design', resource: 'https://www.nngroup.com/articles/which-ux-research-methods/', aliases: ['ux research'] },
  { name: 'Docker', category: 'Cloud', resource: 'https://docs.docker.com/get-started/' },
  { name: 'AWS', category: 'Cloud', resource: 'https://aws.amazon.com/training/digital/', aliases: ['amazon web services'] },
  { name: 'Linux', category: 'Cloud', resource: 'https://linuxjourney.com/' },
  { name: 'Communication', category: 'Professional', resource: 'https://www.coursera.org/learn/wharton-communication-skills', aliases: ['communication skills'] },
  { name: 'Time Management', category: 'Professional', resource: 'https://www.coursera.org/learn/work-smarter-not-harder', aliases: ['time management skills', 'time-management'] },
  { name: 'MS Office', category: 'Business', resource: 'https://support.microsoft.com/en-us/office', aliases: ['microsoft office', 'microsoft office suite', 'office suite', 'ms office skills'] },
  { name: 'Management Skills', category: 'Business', resource: 'https://www.open.edu/openlearn/money-business', aliases: ['management skill', 'managerial skills'] },
  { name: 'Computer Knowledge', category: 'Professional', resource: 'https://edu.gcfglobal.org/en/topics/computerbasics/', aliases: ['computer literacy', 'computer skills', 'basic computer knowledge', 'basic computer skills'] },
  { name: 'English Language', category: 'Professional', resource: 'https://learnenglish.britishcouncil.org/', aliases: ['english language skills', 'english proficiency'] },
  { name: 'Automation', category: 'Engineering', resource: 'https://learn.microsoft.com/en-us/training/powerplatform/power-automate/', aliases: ['workflow automation', 'process automation', 'business process automation', 'marketing automation'] },
  { name: 'CRM', category: 'Business', resource: 'https://trailhead.salesforce.com/content/learn/modules/lex_implementation_basics', aliases: ['customer relationship management', 'crm software'] },
  { name: 'Teamwork', category: 'Professional', resource: 'https://www.atlassian.com/team-playbook', aliases: ['collaboration', 'team player', 'teamwork skills', 'working in a team', 'worked in a team', 'team collaboration', 'cross-functional collaboration'] },
  { name: 'Purchasing', category: 'Business', resource: 'https://www.cips.org/knowledge/procurement-topics-and-skills', aliases: ['procurement', 'purchasing skills'] },
  { name: 'Application Development', category: 'Development', resource: 'https://developer.mozilla.org/en-US/docs/Learn', aliases: ['software development', 'app development'] },
  { name: 'Oracle', category: 'Data', resource: 'https://docs.oracle.com/en/database/', aliases: ['oracle database', 'oracle db'] },
  { name: 'Marketing', category: 'Marketing', resource: 'https://skillshop.withgoogle.com/', aliases: ['marketing skills'] },
  { name: 'Software Applications', category: 'Development', resource: 'https://edu.gcfglobal.org/en/computerbasics/', aliases: ['software application'] },

  { name: 'Project Management', category: 'Business', resource: 'https://www.pmi.org/about/learn-about-pmi/what-is-project-management', aliases: ['project planning'] },
  { name: 'Business Communication', category: 'Business', resource: 'https://www.coursera.org/learn/wharton-communication-skills' },
  { name: 'Entrepreneurship', category: 'Business', resource: 'https://www.sba.gov/business-guide' },
  { name: 'Operations Management', category: 'Business', resource: 'https://www.open.edu/openlearn/money-business' },
  { name: 'Accounting', category: 'Finance', resource: 'https://www.accountingcoach.com/' },
  { name: 'Bookkeeping', category: 'Finance', resource: 'https://www.accountingcoach.com/bookkeeping/explanation' },
  { name: 'Financial Literacy', category: 'Finance', resource: 'https://www.khanacademy.org/college-careers-more/personal-finance' },
  { name: 'Financial Analysis', category: 'Finance', resource: 'https://www.cfainstitute.org/en/programs/investment-foundations' },
  { name: 'Customer Service', category: 'Professional', resource: 'https://www.coursera.org/learn/customer-service-fundamentals', aliases: ['client service'] },
  { name: 'Sales', category: 'Business', resource: 'https://academy.hubspot.com/courses/sales' },
  { name: 'Digital Marketing', category: 'Marketing', resource: 'https://skillshop.withgoogle.com/', aliases: ['online marketing'] },
  { name: 'SEO', category: 'Marketing', resource: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', aliases: ['search engine optimization'] },
  { name: 'Content Writing', category: 'Marketing', resource: 'https://owl.purdue.edu/owl/general_writing/index.html', aliases: ['copywriting'] },
  { name: 'Social Media Marketing', category: 'Marketing', resource: 'https://academy.hubspot.com/courses/social-media' },
  { name: 'Graphic Design', category: 'Creative', resource: 'https://www.canva.com/designschool/' },
  { name: 'Photography', category: 'Creative', resource: 'https://www.adobe.com/creativecloud/photography/discover.html' },
  { name: 'Video Editing', category: 'Creative', resource: 'https://www.blackmagicdesign.com/products/davinciresolve/training' },
  { name: 'Public Speaking', category: 'Professional', resource: 'https://www.toastmasters.org/resources/public-speaking-tips' },
  { name: 'Teaching Methods', category: 'Education', resource: 'https://www.open.edu/openlearn/education-development' },
  { name: 'Lesson Planning', category: 'Education', resource: 'https://www.edutopia.org/' },
  { name: 'Tutoring', category: 'Education', resource: 'https://www.khanacademy.org/coach-res' },
  { name: 'First Aid', category: 'Healthcare', resource: 'https://www.redcross.org/take-a-class/first-aid' },
  { name: 'Medical Terminology', category: 'Healthcare', resource: 'https://medlineplus.gov/medicalwords.html' },
  { name: 'Patient Communication', category: 'Healthcare', resource: 'https://www.ahrq.gov/health-literacy/professional-training/index.html' },
  { name: 'Anatomy', category: 'Healthcare', resource: 'https://openstax.org/details/books/anatomy-and-physiology-2e' },
  { name: 'Mechanical Engineering', category: 'Engineering', resource: 'https://www.khanacademy.org/science/physics' },
  { name: 'Electrical Engineering', category: 'Engineering', resource: 'https://www.allaboutcircuits.com/textbook/', aliases: ['electrical engineering skills'] },
  { name: 'Electrical Fundamentals', category: 'Engineering', resource: 'https://www.allaboutcircuits.com/textbook/' },
  { name: 'Aptitude', category: 'Professional', resource: 'https://www.khanacademy.org/math', aliases: ['aptitude test', 'quantitative aptitude', 'logical aptitude'] },
  { name: 'CAD', category: 'Engineering', resource: 'https://www.autodesk.com/learning' },
  { name: 'Mathematics', category: 'Science', resource: 'https://www.khanacademy.org/math' },
  { name: 'Biology', category: 'Science', resource: 'https://openstax.org/subjects/science' },
  { name: 'Chemistry', category: 'Science', resource: 'https://chem.libretexts.org/' },
  { name: 'Research Methods', category: 'Science', resource: 'https://www.open.edu/openlearn/' },
  { name: 'Legal Research', category: 'Law', resource: 'https://www.law.cornell.edu/wex' },
  { name: 'Legal Writing', category: 'Law', resource: 'https://www.law.cornell.edu/wex' },
  { name: 'Food Safety', category: 'Hospitality', resource: 'https://www.who.int/health-topics/food-safety' },
  { name: 'Event Planning', category: 'Hospitality', resource: 'https://www.eventbrite.com/blog/' },
  { name: 'Hotel Operations', category: 'Hospitality', resource: 'https://www.alison.com/tag/hospitality' },
  { name: 'Inventory Management', category: 'Logistics', resource: 'https://www.investopedia.com/terms/i/inventory-management.asp' },
  { name: 'Supply Chain Management', category: 'Logistics', resource: 'https://www.ascm.org/learning-development/' },
  { name: 'Driving Safety', category: 'Logistics', resource: 'https://www.morth.nic.in/road-safety' },
  { name: 'Carpentry', category: 'Trades', resource: 'https://www.familyhandyman.com/list/carpentry-skills/' },
  { name: 'Plumbing Fundamentals', category: 'Trades', resource: 'https://www.careeronestop.org/' },
  { name: 'Welding Fundamentals', category: 'Trades', resource: 'https://www.aws.org/education' },
  { name: 'Crop Science', category: 'Agriculture', resource: 'https://www.fao.org/elearning/' },
  { name: 'Soil Science', category: 'Agriculture', resource: 'https://www.fao.org/soils-portal/soil-survey/soil-classification/en/' },
  { name: 'Public Administration', category: 'Public Service', resource: 'https://www.open.edu/openlearn/money-business' },
  { name: 'Policy Research', category: 'Public Service', resource: 'https://www.un.org/en/academic-impact' },
  { name: 'Leadership', category: 'Professional', resource: 'https://www.coursera.org/learn/leadership-skills' },

]

const catalogByName = new Map(skillCatalog.map((s) => [s.name.toLowerCase(), s]))

export function getSkillInfo(name: string): SkillInfo | undefined {
  return catalogByName.get(name.toLowerCase())
}

export function learningLink(name: string) {
  return (
    getSkillInfo(name)?.resource ??
    `https://www.google.com/search?q=${encodeURIComponent(`learn ${name} free tutorial`)}`
  )
}

/** Finds known skills and aliases using normalized whole-phrase matching. */
export function extractSkills(text: string): string[] {
  const normalizedText = ` ${text.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim()} `
  const found = new Set<string>()
  for (const skill of skillCatalog) {
    const terms = [skill.name, ...(skill.aliases ?? [])]
    const matched = terms.some((term) => {
      const normalizedTerm = term.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim()
      return normalizedTerm.length > 0 && normalizedText.includes(` ${normalizedTerm} `)
    })
    if (matched) found.add(skill.name)
  }
  return [...found]
}

export type JobMatch = {
  score: number
  matched: string[]
  missing: string[]
}

/** Build the required-skill list from both provider tags and the full role description. */
export function requiredSkillsFor(job: Job): string[] {
  const unique = new Map<string, string>()
  for (const value of [...job.skills, ...extractSkills(job.description)]) {
    const label = value.trim()
    if (label && !unique.has(canonicalSkill(label))) unique.set(canonicalSkill(label), label)
  }
  return [...unique.values()]
}

function canonicalSkill(value: string): string {
  const normalized = value.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim()
  for (const skill of skillCatalog) {
    const terms = [skill.name, ...(skill.aliases ?? [])]
    if (terms.some((term) => term.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim() === normalized)) {
      return skill.name.toLowerCase()
    }
  }
  return normalized
}

/** Transparent score: matched required skills / total required skills × 100. */
export function matchJob(job: Job, userSkills: string[]): JobMatch {
  const required = requiredSkillsFor(job)
  const have = new Set(userSkills.map(canonicalSkill))
  const matched = required.filter((s) => have.has(canonicalSkill(s)))
  const missing = required.filter((s) => !have.has(canonicalSkill(s)))
  const score = required.length ? Math.round((matched.length / required.length) * 100) : 0
  return { score, matched, missing }
}

export type SkillGap = {
  skill: string
  category: string
  demand: number
  avgBoost: number
  jobTitles: string[]
  resource: string
}

/**
 * Ranks missing skills by how many listed jobs require them, plus the average
 * match-score improvement across all jobs if the user learned that skill.
 */
export function analyzeSkillGaps(jobs: Job[], userSkills: string[]): SkillGap[] {
  const have = new Set(userSkills.map((s) => s.toLowerCase()))
  const gaps = new Map<string, SkillGap>()

  for (const job of jobs) {
    const required = requiredSkillsFor(job)
    if (!required.length) continue
    const perSkillBoost = 100 / required.length
    for (const skill of required) {
      if (have.has(skill.toLowerCase())) continue
      const entry = gaps.get(skill) ?? {
        skill,
        category: getSkillInfo(skill)?.category ?? 'Other',
        demand: 0,
        avgBoost: 0,
        jobTitles: [],
        resource: learningLink(skill),
      }
      entry.demand += 1
      entry.avgBoost += perSkillBoost
      entry.jobTitles.push(job.title)
      gaps.set(skill, entry)
    }
  }

  const total = Math.max(jobs.length, 1)
  return [...gaps.values()]
    .map((g) => ({ ...g, avgBoost: Math.round((g.avgBoost / total) * 10) / 10 }))
    .sort((a, b) => b.demand - a.demand || b.avgBoost - a.avgBoost)
}

export function matchTone(score: number) {
  if (score >= 70) return 'strong' as const
  if (score >= 40) return 'fair' as const
  return 'low' as const
}
