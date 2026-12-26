import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'
import { buildSync } from 'esbuild'
import { portfolio } from '../src/data/portfolio.js'

const repoRoot = new URL('..', import.meta.url).pathname

const loadHarness = async (relativeComponentPath, exportedName) => {
  const tempDir = await mkdtemp(join(tmpdir(), 'task9-interaction-'))
  const bundlePath = join(tempDir, `${exportedName}.mjs`)
  const entryFile = new URL(relativeComponentPath, import.meta.url).pathname
  const motionFile = new URL('../src/app/motion.js', import.meta.url).pathname
  const source = `
    import React, { act } from 'react'
    import { render } from '@testing-library/react'
    import Component from ${JSON.stringify(entryFile)}
    import { ScrollTrigger, gsap } from ${JSON.stringify(motionFile)}

    globalThis.IS_REACT_ACT_ENVIRONMENT = true

    const summaryOf = (container) => {
      const buttons = [...container.querySelectorAll('.choices button')]
        .map((node) => ({ year: node.textContent, pressed: node.getAttribute('aria-pressed') === 'true', click: () => node.click() }))
      const summaryNode = container.querySelector('.activity__summary')

      return {
        buttons,
        summary: summaryNode?.textContent ?? '',
        busyDays: container.querySelectorAll('.activity__days i:not([data-level="0"])').length,
      }
    }

    export function exercise(props = {}, clickedYear) {
      let view
      act(() => {
        view = render(React.createElement(Component, props))
      })

      const initial = summaryOf(view.container)
      const target = initial.buttons.find((button) => button.year === String(clickedYear))

      if (target?.click) {
        act(() => {
          target.click()
        })
      }

      const afterClick = summaryOf(view.container)

      act(() => {
        view.unmount()
      })
      // Its timers would keep the test process alive.
      ScrollTrigger.disable()
      gsap.ticker.sleep()

      return { initial, afterClick }
    }
  `

  const result = buildSync({
    stdin: {
      contents: source,
      resolveDir: repoRoot,
      sourcefile: `${exportedName}.entry.mjs`,
      loader: 'js',
    },
    bundle: true,
    format: 'esm',
    platform: 'browser',
    write: false,
    jsx: 'automatic',
  })

  await writeFile(bundlePath, result.outputFiles[0].text, 'utf8')
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/', pretendToBeVisual: true })
  dom.window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
  const globalKeys = ['window', 'document', 'navigator', 'HTMLElement', 'Node', 'requestAnimationFrame', 'cancelAnimationFrame', 'IS_REACT_ACT_ENVIRONMENT']
  const previous = new Map(globalKeys.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
  const replacements = {
    window: dom.window,
    document: dom.window.document,
    navigator: dom.window.navigator,
    HTMLElement: dom.window.HTMLElement,
    Node: dom.window.Node,
    requestAnimationFrame: dom.window.requestAnimationFrame.bind(dom.window),
    cancelAnimationFrame: dom.window.cancelAnimationFrame.bind(dom.window),
    IS_REACT_ACT_ENVIRONMENT: true,
  }
  for (const [key, value] of Object.entries(replacements)) {
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value })
  }
  const module = await import(pathToFileURL(bundlePath).href)
  return {
    ...module,
    cleanup: async () => {
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor)
        else delete globalThis[key]
      }
      dom.window.close()
      await rm(tempDir, { recursive: true, force: true })
    },
  }
}

test('ActivityHeatmap updates pressed state, summary, and stats after clicking a year', async () => {
  let cleanup = async () => {}
  try {
    const loaded = await loadHarness('../src/components/ui/ActivityHeatmap.jsx', 'ActivityHeatmapHarness')
    cleanup = loaded.cleanup
    const activityYears = portfolio.activity.years
    const newestYear = activityYears.at(-1)
    const historicalYear = activityYears.find(({ year }) => year < newestYear.year)
    const summary = ({ year, totalContributions, activeDays, longestStreak }) => `${totalContributions.toLocaleString('en-US')} contributions in ${year}, on ${activeDays} days. The longest streak was ${longestStreak} days.`
    const { initial, afterClick } = loaded.exercise({}, historicalYear.year)

    assert.deepEqual(initial.buttons.map(({ year, pressed }) => ({ year, pressed })), [
      ...activityYears.map(({ year }) => ({ year: String(year), pressed: year === newestYear.year })),
    ])
    assert.equal(initial.summary, summary(newestYear))
    assert.equal(initial.busyDays, newestYear.activeDays)

    assert.deepEqual(afterClick.buttons.map(({ year, pressed }) => ({ year, pressed })), [
      ...activityYears.map(({ year }) => ({ year: String(year), pressed: year === historicalYear.year })),
    ])
    assert.equal(afterClick.summary, summary(historicalYear))
    assert.equal(afterClick.busyDays, historicalYear.activeDays)
  } finally {
    await cleanup()
  }
})

test('ParticlePortrait registers Three.js pointer interaction and never reads the photo', async () => {
  const source = await readFile(new URL('../src/components/portrait/ParticlePortrait.jsx', import.meta.url), 'utf8')

  assert.match(source, /WebGLRenderer/)
  assert.match(source, /new THREE\.Points/)
  for (const event of ['pointermove', 'pointerleave', 'pointerdown']) assert.match(source, new RegExp(event))
  assert.match(source, /motion\.matches/)
  assert.doesNotMatch(source, /getImageData|drawImage/)
})
