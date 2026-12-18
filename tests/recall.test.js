import test from 'node:test'
import assert from 'node:assert/strict'
import { cards, dueCards, schedule } from '../src/recall.js'
import { topics } from '../src/catalog.js'

test('every topic has a bilingual recall card', () => {
  assert.equal(cards.length, topics.length)
  for (const card of cards) {
    for (const field of [card.front, card.back]) assert.equal(field.split('¦').length, 2)
  }
})
test('review scheduling advances, caps and resets after a mistake', () => {
  const start = new Date(2026, 10, 30, 14, 15)
  const first = schedule(null, true, start)
  assert.equal(first.due, new Date(2026, 11, 1).getTime())
  const again = schedule(first, false, start)
  assert.equal(again.due, start.getTime() + 600000)
  assert.equal(again.stage, -1)
  assert.equal(schedule({ stage: 4 }, true, start).stage, 4)
  assert.deepEqual(
    dueCards({ db1: again, db2: first }, again.due).map((c) => c.id),
    ['db1'],
  )
})
