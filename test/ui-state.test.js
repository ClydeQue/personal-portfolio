import test from 'node:test'
import assert from 'node:assert/strict'
import { Suspense, createElement } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { optional } from '../src/app/optional.js'
import { switchLights } from '../src/app/pageSwap.js'
import { readPortfolioView, VIEW_STORAGE_KEY, writePortfolioView } from '../src/app/uiState.js'

test('view storage accepts only Personal and Professional', () => {
  assert.equal(readPortfolioView({ getItem: () => 'professional' }), 'professional')
  assert.equal(readPortfolioView({ getItem: () => 'original' }), 'personal')
  assert.equal(readPortfolioView({ getItem: () => { throw new Error('blocked') } }), 'personal')
  assert.equal(readPortfolioView(undefined), 'personal')
  assert.equal(VIEW_STORAGE_KEY, 'portfolio-view')
})

test('view persistence normalizes writes and tolerates unavailable storage', () => {
  const writes = []
  assert.equal(writePortfolioView({ setItem: (...args) => writes.push(args) }, 'professional'), true)
  assert.deepEqual(writes, [['portfolio-view', 'professional']])
  assert.equal(writePortfolioView({ setItem: () => { throw new Error('blocked') } }, 'personal'), false)
})

test('the view changes at once where the browser cannot animate the light', (t) => {
  globalThis.document = {}
  t.after(() => { delete globalThis.document })
  let changes = 0
  switchLights(true, undefined, () => { changes += 1 })
  assert.equal(changes, 1)
})

test('a part whose file never arrives leaves the rest of the page standing', async () => {
  const show = async (load) => {
    const { prelude } = await prerenderToNodeStream(createElement('main', null, 'Clyde Que', createElement(Suspense, null, createElement(optional(load)))))
    return (await prelude.toArray()).join('').replaceAll(/<!--.*?-->/g, '')
  }
  assert.equal(await show(() => Promise.resolve({ default: () => 'figure' })), '<main>Clyde Quefigure</main>')
  assert.equal(await show(() => Promise.reject(new Error('offline'))), '<main>Clyde Que</main>')
})
