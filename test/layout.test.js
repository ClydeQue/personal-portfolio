import test from 'node:test'
import assert from 'node:assert/strict'
import { tileSpans } from '../src/components/project/tileLayout.js'
import { yearGrid } from '../src/data/yearGrid.js'

test('project tiles always fill whole rows and never leave one alone', () => {
  assert.deepEqual(tileSpans(1), [12])
  for (let count = 2; count <= 24; count += 1) {
    const spans = tileSpans(count)
    assert.equal(spans.length, count)
    let row = 0
    for (const span of spans) {
      assert.notEqual(span, 12, `${count} tiles leave one alone`)
      row += span
      assert.ok(row <= 12, `${count} tiles overflow a row`)
      if (row === 12) row = 0
    }
    assert.equal(row, 0, `${count} tiles leave a gap`)
  }
})

test('the activity calendar places each day on its week and weekday', () => {
  const { days, months } = yearGrid({ year: 2024, contributionsByDate: [{ date: '2024-02-29', contributions: 1, level: 1 }] })
  assert.equal(days.length, 366)
  assert.deepEqual([days[0].week, days[0].weekday], [1, 2]) // January 1, 2024 was a Monday
  const leapDay = days[59]
  assert.deepEqual([leapDay.level, leapDay.weekday, leapDay.label], [1, 5, 'February 29, 2024: 1 contribution'])
  assert.equal(days.filter(({ level }) => level > 0).length, 1)
  assert.deepEqual([months[0].name, months[0].week, months[11].name], ['Jan', 1, 'Dec'])
})
