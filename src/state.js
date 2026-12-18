import { createContext, useContext, useState, useEffect } from 'react'
import { localize } from './catalog.js'
import { lessons } from './lessons.js'

export const Context = createContext(null)
export const useApp = () => useContext(Context)
export function dateKey(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-')
}
export function week(date) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(date)
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i)
    return d
  })
}
const initial = {
  lang: 'vi',
  goal: 5,
  days: [],
  review: {},
  read: [],
  labs: [],
  saved: [],
  history: [],
  drafts: {},
  grades: {},
  last: 'join',
  exams: [],
}
const key = 'studyhub-v1'
function restore() {
  try {
    return { ...initial, ...JSON.parse(localStorage.getItem(key)) }
  } catch {
    return initial
  }
}
export function useStore() {
  const [data, set] = useState(restore)
  const [storageError, warn] = useState(false)
  const [path, route] = useState(location.hash.slice(2))
  const [page = 'home', id, mode] = (path || 'home').split('/')
  const patch = (update) =>
    set((prev) => ({ ...prev, ...(typeof update === 'function' ? update(prev) : update) }))
  const t = (text) => localize(text, data.lang)
  useEffect(() => {
    const onChange = () => {
      route(location.hash.slice(2))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  useEffect(() => {
    document.documentElement.lang = data.lang
    document.title = 'StudyHub · ' + t('Học tập cá nhân¦Personal learning')
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch {
      warn(true)
    }
  }, [data])
  useEffect(() => {
    if (page === 'lesson' && Object.hasOwn(lessons,id)) patch({ last: id, lastPath:path })
  }, [path])
  function record(attempts = [], update = {}) {
    const date = Date.now()
    patch((prev) => ({
      days: [...new Set([...prev.days, dateKey()])],
      history: [...attempts.map((a) => ({ ...a, date })), ...prev.history],
      ...(typeof update === 'function' ? update(prev) : update),
    }))
  }
  function draft(key, value) {
    patch((prev) => ({ drafts: { ...prev.drafts, [key]: value } }))
  }
  const latest = new Map()
  for (const attempt of data.history) if (!latest.has(attempt.key)) latest.set(attempt.key, attempt)
  const wrong = [...latest.values()].filter((a) => !a.ok)
  return { data, t, patch, page, id, mode, path, record, draft, latest, wrong, storageError }
}
export function toggle(items, id) {
  return items.includes(id) ? items.filter((i) => i !== id) : [...items, id]
}
