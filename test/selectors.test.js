import test from 'node:test'
import assert from 'node:assert/strict'
import { postBySlug, projectBySlug, relatedProjects } from '../src/data/selectors.js'
import { portfolio } from '../src/data/portfolio.js'

test('every published project resolves to a complete detail record', () => {
  for (const project of portfolio.projects) {
    const resolved = projectBySlug(project.slug)
    assert.ok(resolved.bodySections.length >= 2)
    assert.ok(resolved.placeholder || resolved.gallery.length >= 1)
    const related = relatedProjects(project.slug)
    assert.equal(related.length, 2)
    assert.ok(related.every((other) => other && other !== project), project.slug)
  }
})

test('selectors return deterministic related records', () => {
  assert.equal(projectBySlug('court-avenue').title, 'Court Avenue ZC')
  assert.equal(projectBySlug('waiveright'), undefined)
  assert.equal(projectBySlug('offline-pos'), undefined)
  assert.equal(postBySlug('capytech-scorm-qa-sandbox').slug, 'capytech-scorm-qa-sandbox')
})

test('related project records honor explicit order and omit the current project', () => {
  assert.deepEqual(relatedProjects('court-avenue').map(({ slug }) => slug), [
    'casadelentes', 'ims',
  ])
})
