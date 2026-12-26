import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { portfolio } from '../src/data/portfolio.js'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const productionFiles = (directory) => readdirSync(directory).flatMap((name) => {
  const path = join(directory, name)
  return statSync(path).isDirectory() ? productionFiles(path) : [path]
})
const readProductionSources = () => productionFiles('src').map((path) => readFileSync(path, 'utf8')).join('\n')

test('legacy mode, Lenis, and analytics sources are absent', () => {
  for (const path of ['src/modes', 'src/layouts', 'src/jstn', 'src/components/ModeSwitcher.jsx']) {
    assert.equal(existsSync(path), false, `${path} must be removed`)
  }

  const production = readProductionSources()
  assert.doesNotMatch(production, /\blenis\b|@vercel\/analytics|Original mode|JSTN mode/i)
})

test('production media and fonts contain no remote hotlinks', () => {
  assert.doesNotMatch(readProductionSources(), /raw\.githubusercontent\.com|pbs\.twimg\.com|media\.licdn\.com|jstn\.site\//i)
})

test('test dependencies avoid the deprecated React test renderer', () => {
  const packageJson = JSON.parse(read('package.json'))

  assert.equal(packageJson.devDependencies['react-test-renderer'], undefined)
  assert.ok(packageJson.devDependencies['@testing-library/react'])
  assert.ok(packageJson.devDependencies.jsdom)
  assert.equal(packageJson.engines.node, '>=22.22.2')
})

test('Vercel serves the SPA entry for every client-side route', () => {
  const vercelConfig = JSON.parse(read('vercel.json'))

  assert.deepEqual(vercelConfig.rewrites, [{ source: '/(.*)', destination: '/index.html' }])
})

test('Home registers both persisted views without a mode switch', () => {
  const source = read('src/pages/HomePage.jsx')
  assert.match(source, /personal/i)
  assert.match(source, /professional/i)
  assert.doesNotMatch(source, /Original mode|JSTN mode|ModeSwitcher/)
})

test('Home presentation content is supplied by the canonical portfolio record', () => {
  assert.ok(portfolio.associations.length >= 2)
  assert.ok(portfolio.techGroups.length >= 2)
  assert.ok(portfolio.bio.length >= 3)
})

test('activity consumers present GitHub contributions, not local repository commits', () => {
  for (const path of ['src/pages/HomePage.jsx', 'src/pages/ExperiencePage.jsx', 'src/components/ui/ActivityHeatmap.jsx']) {
    const source = read(path)
    assert.doesNotMatch(source, /commitsByDate|totalCommits|repository snapshot/i)
  }

  const heatmap = read('src/components/ui/ActivityHeatmap.jsx')
  assert.match(heatmap, /GitHub activity/)
  assert.match(heatmap, /totalContributions, 'contribution'/)
})

test('App registers About, Projects, and project detail pages', () => {
  const source = read('src/App.jsx')
  for (const page of ['AboutPage', 'ProjectsPage', 'ProjectDetailPage']) assert.match(source, new RegExp(page))
})

test('App registers writing and not-found surfaces without a public license page', () => {
  const source = read('src/App.jsx')
  for (const page of ['BlogPage', 'BlogDetailPage', 'NotFoundPage']) assert.match(source, new RegExp(page))
  assert.doesNotMatch(source, /LicensePage/)
  assert.equal(existsSync('src/pages/LicensePage.jsx'), false)
  assert.equal(existsSync('LICENSE'), false)
  assert.equal(existsSync('public/LICENSE.txt'), false)
  assert.equal(JSON.parse(read('package.json')).license, undefined)

  const footer = read('src/components/shell/Footer.jsx')
  assert.doesNotMatch(footer, /JSTN|GPL|license/i)
})

test('writing detail stays text-focused without unsupported article chrome', () => {
  const source = read('src/pages/BlogDetailPage.jsx')

  assert.doesNotMatch(source, /relatedPosts|shareProject|ImageWithFallback|readingTime/)
  assert.match(source, /Back to writing/)
  assert.match(source, /postBySlug/)
})

test('Home, About, and the document never publish where Clyde lives', () => {
  for (const path of ['src/pages/HomePage.jsx', 'src/pages/AboutPage.jsx']) assert.doesNotMatch(read(path), /identity\.location|Based in/)
  assert.doesNotMatch(read('index.html'), /based in Zamboanga City|Zamboanga City, Philippines/i)
})

test('every page offers email and a call, and a project page can be shared', () => {
  const footer = read('src/components/shell/Footer.jsx')
  assert.match(footer, /icon="mail">Email me</)
  assert.match(footer, /icon="calendar" tone="plain">Schedule a call</)
  assert.match(read('src/pages/ProjectDetailPage.jsx'), /icon="share"/)
})

test('Experience shows the roles, recognition, education, and activity', () => {
  const source = read('src/pages/ExperiencePage.jsx')
  for (const part of ['<Roles showLocations />', '<Recognition />', '<Education />', '<ActivityHeatmap />']) assert.ok(source.includes(part), part)
})

test('writing entries open their local case-study route without a provisional reading-time claim', () => {
  const source = read('src/components/ui/PostList.jsx')
  assert.match(source, /href=\{`\/blog\/\$\{slug\}`\}/)
  assert.doesNotMatch(source, /readingTime/)
})
