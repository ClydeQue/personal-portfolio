import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const sources = (directory) => readdirSync(new URL(`../${directory}`, import.meta.url), { recursive: true })
  .filter((name) => /\.jsx?$/.test(name)).map((name) => [name, read(`${directory}/${name}`)])

test('the view switch is in the header and the menu, and a new choice on another route returns Home', () => {
  const header = read('src/components/shell/Header.jsx')
  assert.equal(header.match(/<ViewSwitch /g).length, 2)
  assert.doesNotMatch(header, /route\.name === 'home'/)
  const app = read('src/App.jsx')
  assert.match(app, /if \(next === view\) return/)
  assert.match(app, /if \(route\.name !== 'home'\) navigate\('\/'\)/)
})

test('the menu is a native dialog, so Escape, focus and the page behind it are handled', () => {
  const header = read('src/components/shell/Header.jsx')
  assert.match(header, /<dialog className="menu"/)
  assert.match(header, /showModal\(\)/)
  assert.match(header, />Menu<\/button>/)
})

test('every animation is skipped for visitors who ask for less motion', () => {
  const animated = sources('src').filter(([, source]) => /gsap\.(from|to|fromTo|timeline|quickTo)\(/.test(source))
  assert.ok(animated.length >= 8)
  for (const [name, source] of animated) assert.match(source, /\bMOTION\b/, `${name} must check MOTION`)
})

test('the opening figure is flat and never moves or redraws by itself', () => {
  const source = read('src/components/portrait/ParticlePortrait.jsx')
  assert.match(source, /OrthographicCamera/)
  assert.doesNotMatch(source, /rotation|uTime|repeat|yoyo/)
  assert.match(source, /if \(!stale && scroll\.morph === uniform\.uMorph\.value\) return/)
})

test('styles never animate every property at once', () => {
  for (const name of readdirSync(new URL('../src/styles', import.meta.url))) assert.doesNotMatch(read(`src/styles/${name}`), /transition:\s*all/)
})
