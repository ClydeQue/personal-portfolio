import test from 'node:test'
import assert from 'node:assert/strict'
import { createFigure, figureSize, hilbert } from '../src/components/portrait/portrait.js'

test('the figure is an outline full of sparkles with no face in it', () => {
  const sparkles = createFigure(120_000) // Many more than the page draws, so chance evens out.
  assert.equal(sparkles.length, 120_000)
  assert.ok(sparkles.every((at) => at.every((value, axis) => value >= 0 && value <= figureSize[axis])))

  // Eyes, a nose or a mouth would leave dense and empty patches where the face would be.
  const patches = new Array(6).fill(0)
  for (const [x, y] of sparkles) if (x >= 310 && x < 480 && y >= 130 && y < 330) patches[Math.floor((x - 310) / 85) + 2 * Math.floor((y - 130) / 66.7)] += 1
  assert.ok(Math.max(...patches) < 2 * Math.min(...patches), `uneven patches: ${patches}`)
})

test('the ordering curve visits every cell of a block once before it leaves it', () => {
  const seen = new Set()
  for (let x = 0; x < 32; x += 1) for (let y = 0; y < 32; y += 1) seen.add(hilbert(x, y))
  assert.equal(seen.size, 1024)
  assert.equal(Math.max(...seen), 1023)
})
