import test from 'node:test'
import assert from 'node:assert/strict'
import { createFigure, standIn } from '../src/components/portrait/portrait.js'

const reach = (points, axis) => points.reduce((most, at) => Math.max(most, Math.abs(at[axis])), 0)

test('the figure is a head and shoulders with real depth and no face', () => {
  const particles = createFigure(120_000) // Many more than the page draws, so chance evens out.
  assert.equal(particles.length, 120_000)
  const head = particles.filter(([, y]) => y > .6)
  assert.ok(reach(particles, 0) > 2.5 * reach(head, 0), 'the shoulders are much wider than the head')
  assert.ok(reach(head, 2) > .4, 'the head is round, not flat')

  // Eyes, a nose or a mouth would make some patch of the front denser or emptier than the back.
  const patches = new Map()
  for (const [x, y, z] of head) {
    if (Math.abs(x) > .36 || y < .75 || y > 1.5) continue
    const patch = `${x > 0 ? 'right' : 'left'} ${Math.floor((y - .75) / .25)}`
    const count = patches.get(patch) ?? [0, 0]
    count[z > 0 ? 0 : 1] += 1
    patches.set(patch, count)
  }
  assert.equal(patches.size, 6)
  for (const [patch, [front, back]] of patches) assert.ok(front < 1.3 * back && back < 1.3 * front, `${patch}: ${front} in front, ${back} behind`)
})

test('the figure stands exactly where the photo shows him', () => {
  const { unit, x, y } = standIn({ x: 10, y: 20, width: 1086, height: 1449 })
  assert.equal(Math.round(x), 10 + 540)
  assert.equal(Math.round(y - 1.84 * unit), 20 + 165) // the top of his hair
  assert.equal(Math.round(y - .4 * unit), 20 + 560) // his chin
})
