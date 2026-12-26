import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { JSDOM } from 'jsdom'
import { portfolio } from '../src/data/portfolio.js'

const RESUME = '/portfolio/KennethClydeQue_Resume.pdf'
const CLIENT_PAGE = 'https://www.facebook.com/p/Suntastic-Zambo-100063914957141/'

let server
const doms = []
before(async () => { server = await createServer({ appType: 'custom', plugins: [react()], server: { middlewareMode: true } }) })
after(async () => {
  doms.forEach((dom) => dom.window.close())
  await server.close()
})

const render = async (path, props) => {
  const { default: Component } = await server.ssrLoadModule(path)
  const dom = new JSDOM(renderToStaticMarkup(React.createElement(Component, props)))
  doms.push(dom)
  return dom.window.document
}
const renderHome = (view) => render('/src/pages/HomePage.jsx', { view })
const techGroups = (page) => [...page.querySelectorAll('.tech-list section')].map((section) => ({
  title: section.querySelector('h3').textContent,
  items: [...section.querySelectorAll('li')].map((item) => item.textContent),
}))

test('personal home introduces Clyde, his resume and four client systems', async () => {
  const page = await renderHome('personal')

  assert.equal(page.querySelector('h1').textContent, 'I’m Clyde Que') // Screen readers hear this as one line.
  assert.ok([...page.querySelectorAll('strong')].some((phrase) => phrase.textContent === 'software engineer at NGnair'))
  assert.match(page.body.textContent, /GraphQL, and REST APIs/)
  assert.match(page.querySelector(`a[href="${RESUME}"]`).textContent, /View resume/)
  assert.equal(page.querySelectorAll('.panel').length, 4)
  assert.ok(page.querySelector(`a[href="${CLIENT_PAGE}"]`))
})

test('professional home reads as a resume without exposing a location', async () => {
  const page = await renderHome('professional')
  const text = page.body.textContent

  assert.equal(page.querySelector('h1').textContent, 'Kenneth Clyde Que')
  assert.doesNotMatch(text, /Metro Manila|Philippines/)
  for (const phrase of ['software engineer at NGnair', 'Tech stack', 'Codex CLI', 'Codex and Claude Code']) assert.ok(text.includes(phrase), phrase)
  assert.match(page.querySelector(`a[href="${RESUME}"]`).textContent, /View resume/)
  assert.equal(page.querySelectorAll('.role').length, 4)
  assert.equal(page.querySelector('.hero img').getAttribute('src'), portfolio.identity.portrait)
  assert.deepEqual([...page.querySelectorAll('.entries a')].map((link) => link.textContent), portfolio.projects.slice(0, 6).map(({ title }) => title))
})

test('personal home shows the particle figure and never his photo', async () => {
  const page = await renderHome('personal')
  assert.ok(page.querySelector('.hero__frame'))
  assert.equal(page.querySelector(`.hero img, img[src="${portfolio.identity.portrait}"]`), null)
})

test('the sidebar and the phone menu carry the same links and mark the open page', async () => {
  const page = await render('/src/components/shell/Sidebar.jsx', { path: '/projects/ims', view: 'professional' })
  const places = [page.querySelector('.sidebar__body'), page.querySelector('dialog.menu')]
  for (const place of places) {
    assert.deepEqual([...place.querySelectorAll('.nav a')].map((link) => link.textContent), ['Home', 'Projects', 'Experience', 'About', 'Writing', 'Collection'])
    assert.deepEqual([...place.querySelectorAll('[aria-current="page"]')].map((link) => link.textContent), ['Projects'])
    assert.equal(place.querySelector('.view-switch [aria-pressed="true"]').textContent, 'Professional')
    for (const href of [portfolio.socials.email, portfolio.socials.github, portfolio.socials.linkedin, RESUME]) assert.ok(place.querySelector(`a[href="${href}"]`), href)
  }
})

test('associated organizations are keyboard-accessible links to their official sites', async () => {
  const links = [...(await renderHome('personal')).querySelectorAll('.associations a')]
  assert.deepEqual(links.map((link) => link.href), ['https://ngnair.com/', 'https://adzu.edu.ph/', 'https://capytech.com/en/'])
  assert.deepEqual(links.map((link) => link.querySelector('img').alt), portfolio.associations.map(({ name }) => name))
  for (const link of links) {
    assert.equal(link.target, '_blank')
    assert.match(link.rel, /noopener/)
  }
})

test('both views list the same technology groups, each with a real icon', async () => {
  const pages = await Promise.all(['personal', 'professional'].map(renderHome))
  const expected = portfolio.techGroups.map(({ title, items }) => ({ title, items: [...items] }))
  for (const page of pages) {
    assert.deepEqual(techGroups(page), expected)
    for (const item of page.querySelectorAll('.tech-list li')) {
      const logo = item.querySelector('img')
      if (logo) assert.ok(existsSync(new URL(`../public${logo.getAttribute('src')}`, import.meta.url)), item.textContent)
      else assert.ok(item.querySelector('svg path')?.getAttribute('d'), `${item.textContent} has no icon`)
    }
  }
})

test('single-color logos follow the ink of the page without flattening multicolor badges', async () => {
  const items = [...(await renderHome('personal')).querySelectorAll('.tech-list li')]
  const isInk = (name) => items.find((item) => item.textContent === name).querySelector('img').classList.contains('tech-icon--mono')

  const styles = readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8')
  assert.match(styles, /\.tech-icon--mono \{ filter: brightness\(0\); \}/)
  assert.match(styles, /\[data-view='personal'\] :is\(\.tech-icon--mono, \.tech-icon--dark\) \{ filter: brightness\(0\) invert\(1\); \}/)
  for (const name of ['TanStack Query', 'Cloud Storage', 'React', 'Neon']) assert.ok(isInk(name), `${name} must not retain a pale foreground`)
  for (const name of ['C#', 'Codex CLI', 'TypeScript']) assert.ok(!isInk(name), `${name} must preserve its internal detail`)
})

test('particle hero describes the figure and never renders the profile photo behind the canvas', async () => {
  const portrait = (await render('/src/components/portrait/ParticlePortrait.jsx', { alt: 'Kenneth Clyde Que' })).querySelector('.particle-portrait')
  assert.ok(portrait.querySelector('canvas'))
  assert.equal(portrait.querySelector('img, picture'), null)
  assert.equal(portrait.querySelector('.sr-only')?.textContent, 'Kenneth Clyde Que')
})

test('IMS case study shows the infrastructure and screenshots without a system destination', async () => {
  const page = await render('/src/pages/ProjectDetailPage.jsx', { slug: 'ims', path: '/projects/ims' })

  assert.equal(portfolio.projects[0].slug, 'ims')
  assert.equal(portfolio.projects[0].externalUrl, undefined)
  assert.ok(page.querySelector('img[src="/images/ims2.webp"]').alt)
  assert.ok(page.querySelector(`a[href="${CLIENT_PAGE}"]`))
  assert.ok(page.querySelectorAll('.case__body li').length >= 10)
  assert.match(page.querySelector('.facts').textContent, /Cloud Run.*Cloudflare R2/)
  assert.doesNotMatch(page.body.innerHTML, /ims\.suntasticzc|github\.com\/.*Suntastic/)
})
