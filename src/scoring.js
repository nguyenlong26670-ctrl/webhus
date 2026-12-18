import { question } from './questions.js'

export function gradeTarget({ rows, threshold, scale }) {
  const max = Number(scale)
  const goal = Number(threshold)
  if (!max || !threshold || goal < 0 || goal > max || !Number.isFinite(goal)) return { error: 'target' }
  let total = 0,
    missing = 0,
    earned = 0
  for (const row of rows) {
    const weight = Number(row.weight)
    const score = Number(row.score)
    if (
      !Number.isFinite(weight) ||
      !Number.isFinite(score) ||
      weight <= 0 ||
      weight > 100 ||
      score < 0 ||
      score > max
    )
      return { error: 'invalid' }
    total += weight
    if (row.score === '') missing += weight
    else earned += (score * weight) / 100
  }
  if (Math.abs(total - 100) > 1e-6) return { error: 'weight', total }
  const need = missing ? Math.max(0, ((goal - earned) * 100) / missing) : null
  return { earned, need, possible: earned + (missing * max) / 100 >= goal - 1e-9 }
}
export function gradeExam(exam) {
  const attempts = exam.keys.map((key) => {
    const q = question(key)
    return { key, lesson: q.lesson, selected: exam.answers[key], ok: q.answer === exam.answers[key] }
  })
  return { ...exam, attempts, correct: attempts.filter((a) => a.ok).length }
}
