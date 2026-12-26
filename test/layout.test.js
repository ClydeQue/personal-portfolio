import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { VIEW_STORAGE_KEY } from '../src/app/uiState.js'
import { yearGrid } from '../src/data/yearGrid.js'

test('the activity calendar places each day on its week and weekday', () => {
  const { days, months } = yearGrid({ year: 2024, contributionsByDate: [{ date: '2024-02-29', contributions: 1, level: 1 }] })
  assert.equal(days.length, 366)
  assert.deepEqual([days[0].week, days[0].weekday], [1, 2]) // January 1, 2024 was a Monday
  const leapDay = days[59]
  assert.deepEqual([leapDay.level, leapDay.weekday, leapDay.label], [1, 5, 'February 29, 2024: 1 contribution'])
  assert.equal(days.filter(({ level }) => level > 0).length, 1)
  assert.deepEqual([months[0].name, months[0].week, months[11].name], ['Jan', 1, 'Dec'])
})

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const tokens = read('src/styles/tokens.css')
const light = tokens.slice(tokens.indexOf(':root'), tokens.indexOf("[data-view='personal']"))
const dark = tokens.slice(tokens.indexOf("[data-view='personal']"))
const colour = (block, name) => block.match(new RegExp(`--${name}: (#[0-9a-f]{3,6});`))[1]
const luminance = (hex) => {
  const digits = hex.length === 4 ? [...hex.slice(1)].map((digit) => digit + digit) : hex.slice(1).match(/../g)
  const [r, g, b] = digits.map((pair) => parseInt(pair, 16) / 255).map((value) => (value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4))
  return .2126 * r + .7152 * g + .0722 * b
}
const contrast = (one, other) => {
  const [low, high] = [luminance(one), luminance(other)].sort((a, b) => a - b)
  return (high + .05) / (low + .05)
}

test('text is readable with the lights on and off', () => {
  for (const block of [light, dark]) {
    for (const ground of ['ground', 'soft']) {
      for (const ink of ['ink', 'ink-2', 'ink-3']) assert.ok(contrast(colour(block, ink), colour(block, ground)) >= 4.5, `${ink} on ${ground}`)
    }
  }
})

test('the browser bar and the first paint use the same ground as the page', () => {
  const app = read('src/App.jsx')
  const html = read('index.html')
  assert.ok(app.includes(`'${colour(dark, 'ground')}'`))
  assert.equal(luminance(app.match(/'professional' \? '(#[0-9a-f]+)'/)[1]), luminance(colour(light, 'ground')))
  assert.ok(html.includes(`<meta name="theme-color" content="${colour(dark, 'ground')}" />`))
  assert.match(html, /<html lang="en" data-view="personal">/)
  assert.ok(html.includes(`localStorage.getItem('${VIEW_STORAGE_KEY}')`))
})
