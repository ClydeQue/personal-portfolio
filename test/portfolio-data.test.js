import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { portfolio } from '../src/data/portfolio.js'

const collectMediaPaths = (value, found = []) => {
  if (typeof value === 'string' && /^\/(images|icons|fonts|favicon|portfolio)\//.test(value)) found.push(value)
  else if (Array.isArray(value)) value.forEach((item) => collectMediaPaths(item, found))
  else if (value && typeof value === 'object') Object.values(value).forEach((item) => collectMediaPaths(item, found))
  return found
}

test('contains thirteen project case studies and two writing entries', () => {
  assert.equal(portfolio.projects.length, 13)
  assert.ok(portfolio.projects.every(({ group }) => ['client', 'university', 'product'].includes(group)))
  assert.ok(portfolio.projects.every((project) => project.placeholder || project.cover))
  assert.deepEqual(portfolio.projects.slice(0, 3).map(({ slug }) => slug), ['ims', 'court-avenue', 'suntastic-website'])
  assert.equal(portfolio.projects[0].title, 'Inventory Management System')
  assert.equal(portfolio.posts.length, 2)
  assert.equal(portfolio.experiencePhases.length, 4)
  assert.deepEqual(portfolio.experiencePhases.map(({ organization }) => organization), [
    'Ateneo de Zamboanga University', 'NGnair Payments', 'Capytech E-Learning Solutions', 'JP Consulting & Services LLC',
  ])
  assert.equal(portfolio.education.degree, 'Bachelor of Science in Computer Science')
  assert.equal(portfolio.projects.find(({ slug }) => slug === 'leo-rent-a-car').externalUrl, 'https://leorentacarph.com')
  assert.equal(portfolio.experiencePhases[0].role, 'System Developer')
  assert.match(portfolio.experiencePhases[1].role, /Software Engineer.*AI Automation/)
  assert.match(portfolio.experiencePhases[1].summary, /microservices and microfrontends/)
  assert.ok(portfolio.projects.find(({ slug }) => slug === 'ims').technologies.includes('Cloudflare R2'))
  assert.ok(portfolio.projects.find(({ slug }) => slug === 'social-development-unit').technologies.includes('React PDF'))
  assert.ok(portfolio.projects.find(({ slug }) => slug === 'leo-rent-a-car').technologies.includes('React Router'))
})

test('JPCS employment matches the supplied certificate', () => {
  const employment = portfolio.experiencePhases.find(({ organization }) => organization === 'JP Consulting & Services LLC')
  assert.equal(employment.role, 'Full Stack Developer')
  assert.equal(employment.period, 'Jun 2025–Jul 2026')
  assert.equal(employment.duration, '1 year 1 month')
  assert.equal(employment.certificate.period, 'June 6, 2025 to July 12, 2026')
})

test('Family Feud uses the finished Figma screens and source-backed stack', () => {
  const project = portfolio.projects.find(({ slug }) => slug === 'orsem-family-feud')
  assert.equal(project.sourceUrl, 'https://github.com/Arainf/familyfeud')
  assert.deepEqual(project.gallery, ['/images/feud-idle-figma.webp', '/images/feud-game-figma.webp'])
  assert.equal(project.galleryLabel, 'Finished Figma screens')
  assert.ok(project.technologies.includes('Next.js'))
  assert.ok(project.technologies.includes('Supabase'))
  assert.doesNotMatch(project.summary, /cross-device|real-time sync/i)
})

test('writing entries keep unpublished case-study metadata and do not invent reading times', () => {
  for (const post of portfolio.posts) {
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.equal(post.published, null)
    assert.equal(post.readingTime, undefined)
    assert.equal(post.category, 'Portfolio case-study note')
    assert.ok(post.sections.length >= 3)
  }
})

test('writing case-study copy stays factual about the work instead of publication rationale', () => {
  const copy = portfolio.posts.flatMap(({ sections }) => sections.map(({ body }) => body)).join(' ')

  assert.doesNotMatch(copy, /previously published|unsupported outcomes|rather than presenting/i)
})

test('tech stack reflects project, GitHub, cloud, AI, and editor evidence without mixing categories', () => {
  const groups = new Map(portfolio.techGroups.map(({ title, items }) => [title, items]))

  assert.deepEqual([...groups.keys()], [
    'Languages & frontend', 'Services & architecture', 'Data stores',
    'Authentication & security', 'Cloud & delivery', 'AI tools & automation', 'Developer tooling',
  ])
  assert.deepEqual(groups.get('Data stores'), ['PostgreSQL', 'CockroachDB', 'Supabase', 'Neon', 'SQLite', 'Cloudflare D1'])
  for (const item of ['JWT/JWKS', 'Cloudflare Access (Zero Trust)', 'GCP IAM', 'Workload Identity Federation', 'Row-Level Security']) {
    assert.ok(groups.get('Authentication & security').includes(item), `${item} is categorized under Authentication & security`)
  }
  for (const item of ['GCP', 'Cloud Run', 'Cloud Build', 'Cloud Storage', 'AWS EC2', 'AWS S3', 'Cloudflare Workers', 'Cloudflare R2', 'Docker']) {
    assert.ok(groups.get('Cloud & delivery').includes(item), `${item} is categorized under Cloud & delivery`)
  }
  for (const item of ['Codex CLI', 'Claude Code CLI', 'OpenAI API', 'AI-assisted QA', 'Context engineering', 'Graph Engineering', 'Loop Engineering']) {
    assert.ok(groups.get('AI tools & automation').includes(item), `${item} is categorized under AI tools & automation`)
  }
  for (const item of ['Neovim', 'LazyVim', 'Custom Lua modules', 'LazyGit']) {
    assert.ok(groups.get('Developer tooling').includes(item), `${item} is categorized under Developer tooling`)
  }
  assert.ok(groups.get('Services & architecture').includes('Microservices'))
  assert.ok(groups.get('Services & architecture').includes('Microfrontends'))
  assert.ok(groups.get('Services & architecture').includes('Hono'))
  assert.ok(groups.get('Services & architecture').includes('NestJS'))
  assert.ok(groups.get('Services & architecture').includes('GraphQL'))
  assert.ok(groups.get('Services & architecture').includes('REST APIs'))
  assert.ok(!groups.get('Authentication & security').includes('Better Auth'))
  assert.ok(!groups.get('Cloud & delivery').includes('AWS IAM'))
  assert.equal(portfolio.identity.location, undefined)
  const descriptionCopy = portfolio.bio
    .flatMap(({ segments }) => segments.map(({ text }) => text))
    .join(' ')
  assert.match(descriptionCopy, /microservices and microfrontends/i)
})

test('client booking projects use the logos from their sites', () => {
  assert.equal(portfolio.projects.find(({ slug }) => slug === 'court-avenue').logo, '/images/court-avenue-badge.webp')
  assert.equal(portfolio.projects.find(({ slug }) => slug === 'casadelentes').logo, '/images/casadelentes-mark.webp')
})

test('every project card uses a local project or organization logo', () => {
  for (const project of portfolio.projects) {
    assert.match(project.logo, /^\/images\/[a-z0-9-]+\.webp$/)
  }
})

test('bio covers current role, client work, APIs, delivery, and AI workflow', () => {
  const copy = portfolio.bio.flatMap(({ segments }) => segments.map(({ text }) => text)).join(' ')
  for (const term of ['NGnair', 'Capytech', '5+ clients', 'Next.js', 'NestJS', 'ASP.NET Core', 'GraphQL', 'REST APIs', 'AWS', 'Cloudflare', 'Docker', 'GitHub Actions', 'Codex', 'Claude Code']) {
    assert.ok(copy.includes(term), `${term} appears in the introduction`)
  }
})

test('home associations render as meaningful local organization marks', () => {
  assert.deepEqual(portfolio.associations.map(({ name }) => name), [
    'NGnair Payments',
    'Ateneo de Zamboanga University',
    'Capytech E-Learning Solutions',
  ])
  for (const { logo } of portfolio.associations) assert.match(logo, /^\/images\/[a-z0-9/-]+\.(?:svg|png|webp)$/)
})

test('every bio paragraph has readable text and one emphasized phrase', () => {
  for (const { segments } of portfolio.bio) {
    assert.ok(segments.every(({ text }) => typeof text === 'string' && text.length > 0))
    assert.ok(segments.some(({ emphasis }) => emphasis === true))
  }
})

test('all production media references are local', () => {
  const paths = collectMediaPaths(portfolio)
  assert.ok(paths.length > 40)
  for (const path of paths) assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path)
})

test('recursively freezes the portfolio content domain', () => {
  assert.ok(Object.isFrozen(portfolio))
  assert.ok(Object.isFrozen(portfolio.projects))
  assert.ok(Object.isFrozen(portfolio.projects[0]))
  assert.ok(Object.isFrozen(portfolio.projects[0].responsibilities))
  assert.ok(Object.isFrozen(portfolio.posts[0].sections))
})

test('activity uses the generated GitHub contribution calendar snapshot', () => {
  const { activity } = portfolio

  assert.equal(activity.label, 'GitHub contribution activity')
  assert.match(activity.snapshotDate, /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(activity.years.length > 0)
  assert.equal(activity.years[0].year, 2024)
  assert.deepEqual(activity.years.map(({ year }) => year), [...activity.years.map(({ year }) => year)].sort((left, right) => left - right))
  for (const year of activity.years) {
    assert.equal(year.totalContributions, year.contributionsByDate.reduce((total, day) => total + day.contributions, 0))
    assert.equal(year.activeDays, year.contributionsByDate.length)
    assert.ok(year.contributionsByDate.every(({ level }) => Number.isInteger(level) && level >= 1 && level <= 4))
    assert.equal(typeof year.currentStreak, 'number')
    assert.equal(typeof year.longestStreak, 'number')
  }
})

test('text on every project colour, and on its inverted buttons, is easy to read', () => {
  const luminance = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
    .map((value) => (value <= .03928 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4))
    .reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0)
  for (const { slug, look } of portfolio.projects) {
    const [light, dark] = [luminance(look.ground), luminance(look.ink)].sort((a, b) => b - a)
    const ratio = (light + .05) / (dark + .05)
    assert.ok(ratio >= 4.5, `${slug} is ${ratio.toFixed(2)}:1`)
  }
})

test('every main screenshot states its real size, so pages do not jump when it loads', () => {
  const webpSize = (path) => {
    const bytes = readFileSync(new URL(`../public${path}`, import.meta.url))
    return bytes.toString('latin1', 12, 16) === 'VP8X'
      ? [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1]
      : [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff]
  }
  for (const { look } of portfolio.projects) if (look.main) assert.deepEqual(look.size ?? [1440, 900], webpSize(look.main), look.main)
})
