import test from 'node:test'
import assert from 'node:assert/strict'
import { hilbert, portraitPose, readPortrait } from '../src/components/portrait/portrait.js'
import { portraitCounts, portraitSize } from '../src/components/portrait/portraitPoints.js'

test('the stored portrait unpacks to ink and white dots inside the photo', () => {
  const sets = readPortrait()
  assert.deepEqual(sets.map(({ x }) => x.length), portraitCounts)
  for (const { x, y, depth, radius } of sets) {
    assert.ok(x.every((value) => value >= 0 && value <= portraitSize[0]))
    assert.ok(y.every((value) => value >= 0 && value <= portraitSize[1]))
    assert.ok(radius.every((value) => value > 0 && value < 12))
    assert.ok(Math.max(...depth) - Math.min(...depth) > 60, 'the head has depth')
  }
})

test('the face follows the pointer within limits and comes to rest without one', () => {
  const still = { active: false, x: 0, y: 0 }
  const right = portraitPose({ time: 1400, pointer: { active: true, x: 1, y: -1 }, idle: 1 })
  assert.ok(right.yaw > .35 && right.pitch < -.2)
  assert.notDeepEqual(portraitPose({ time: 0, pointer: still, idle: 1 }), portraitPose({ time: 1400, pointer: still, idle: 1 }))
  for (const x of [-9, 9]) assert.ok(Math.abs(portraitPose({ time: 0, pointer: { active: true, x, y: x }, idle: 1 }).yaw) <= .42)
  const rest = portraitPose({ time: 1400, pointer: still, idle: 0 })
  assert.ok(rest.yaw === 0 && rest.pitch === 0)
})

test('the ordering curve visits every cell of a block once before it leaves it', () => {
  const seen = new Set()
  for (let x = 0; x < 32; x += 1) for (let y = 0; y < 32; y += 1) seen.add(hilbert(x, y))
  assert.equal(seen.size, 1024)
  assert.equal(Math.max(...seen), 1023)
})
