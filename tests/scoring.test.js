import test from 'node:test'
import assert from 'node:assert/strict'
import { gradeTarget, gradeExam } from '../src/scoring.js'
import { questions } from '../src/questions.js'

const form = {
  scale: '10',
  threshold: '9',
  rows: [
    { weight: '20', score: '10' },
    { weight: '30', score: '9' },
    { weight: '50', score: '' },
  ],
}

test('target uses missing weight, differentiates a blank from a zero and rejects invalid grade structures', () => {
  const grade = gradeTarget(form)
  assert.equal(grade.earned, 4.7)
  assert.equal(grade.need, 8.6)
  assert.equal(grade.possible, true)
  assert.equal(gradeTarget({ ...form, threshold: '10' }).possible, false)
  assert.equal(gradeTarget({ ...form, threshold: '' }).error, 'target')
  assert.equal(gradeTarget({ ...form, scale: '4', threshold: '3' }).error, 'invalid')
  assert.equal(gradeTarget({ ...form, rows: form.rows.slice(1) }).error, 'weight')
  const complete = gradeTarget({ ...form, rows: [{ score: '0', weight: '100' }] })
  assert.equal(complete.possible, false)
  assert.equal(complete.need, null)
})
test('exam marks missing answers and retains their topic for review', () => {
  const [q1, q2] = questions
  const grade = gradeExam({ keys: [q1.key, q2.key], answers: { [q1.key]: q1.answer } })
  assert.equal(grade.correct, 1)
  assert.equal(grade.attempts[1].ok, false)
  assert.equal(grade.attempts[1].lesson, q2.lesson)
})
