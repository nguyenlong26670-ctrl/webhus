import { useState } from 'react'
import { Bookmark, ArrowRight, Lightbulb, RotateCcw, Check } from 'lucide-react'
import { useApp, toggle } from './state'
import { lessons, lessonIds } from './lessons'
import { questions, question, kinds, levels } from './questions'
import { Heading, SubjectSelect, IconBox } from './ui'
import { Lab } from './Labs'
import { subject } from './catalog'

export function Choices({ q, selected, select, graded = false }) {
  const { t } = useApp()
  return (
    <fieldset>
      <legend>{t(q.prompt)}</legend>
      {q.choices.map((value, i) => (
        <label
          className={
            'choice ' +
            (graded && q.answer === i ? 'correct' : selected === i ? (graded ? 'incorrect' : 'picked') : '')
          }
          key={i}
        >
          <input
            type="radio"
            checked={selected === i}
            name={q.key}
            disabled={graded}
            onChange={() => select(i)}
          />
          {t(value)}
          {graded && q.answer === i && <Check size={18} />}
        </label>
      ))}
    </fieldset>
  )
}
function Save({ item }) {
  const { t, patch, data } = useApp()
  const saved = data.saved.includes(item)
  return (
    <button
      className="icon green"
      aria-pressed={saved}
      aria-label={t(saved ? 'Bỏ lưu¦Unsave' : 'Lưu bài¦Save exercise')}
      onClick={() => patch({ saved: toggle(data.saved, item) })}
    >
      <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}
function Quiz({ item }) {
  const { t, record } = useApp()
  const [q, choose] = useState(item)
  const [selected, select] = useState(null)
  const [graded, grade] = useState(false)
  const [hint, reveal] = useState(0)
  const l = lessons[q.lesson]
  const ok = q.answer === selected
  function reset(next) {
    grade(false)
    choose(next)
    select(null)
    reveal(0)
  }
  const similar = questions.find((r) => r.lesson === q.lesson && r.kind === q.kind && r !== q)
  return (
    <section className="quiz">
      <div className="between">
        <b className="green">
          {t(kinds[q.kind])} · {t(levels[q.difficulty])}
        </b>
        <Save item={q.key} />
      </div>
      <Choices q={q} selected={selected} select={select} graded={graded} />
      {!graded ? (
        <div className="actions">
          <button
            className="btn"
            disabled={selected === null}
            onClick={() => {
              grade(true)
              record([{ key: q.key, lesson: q.lesson, ok, selected }])
            }}
          >
            {t('Nộp bài¦Submit')}
          </button>
          {hint < 2 && (
            <button className="link" onClick={() => reveal(hint + 1)}>
              <Lightbulb size={17} />
              {t('Gợi ý¦Hint')} {hint + 1}
            </button>
          )}
        </div>
      ) : (
        <>
          <div role="status" className={ok ? 'callout' : 'warning'}>
            <b>
              {t(
                ok
                  ? 'Chính xác!¦Correct!'
                  : q.kind === 'concept'
                    ? 'Ôn lại khái niệm¦Review the concept'
                    : 'Xem lại cách áp dụng¦Review the method',
              )}
            </b>
            <p>{t(q.reason)}</p>
            <a href={'#/lesson/' + q.lesson} className="link">
              {t(l.title)}
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="actions">
            <button className="btn secondary" onClick={() => reset(q)}>
              <RotateCcw size={17} />
              {t('Làm lại¦Retry')}
            </button>
            <button className="link" onClick={() => reset(similar)}>
              {t('Câu tương tự¦Similar question')}
              <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}
      {!graded && hint > 0 && (
        <div className="callout">
          {t(l.meaning)}
          {hint > 1 && <p>{t(l.rule)}</p>}
        </div>
      )}
      {!graded && (
        <details key={q.key} className="solution">
          <summary>{t('Xem lời giải¦View solution')}</summary>
          <b>{t(q.choices[q.answer])}</b>
          <p>{t(q.reason)}</p>
        </details>
      )}
    </section>
  )
}
export function Practice() {
  const { id, mode, t } = useApp()
  if (mode === 'lab')
    return (
      <>
        <Quiz item={question(id + '0')} />
        <h2>{t('Thực hành¦Hands-on lab')}</h2>
        <Lab />
        <a className="btn block" href={'#/lesson/' + id + '/apply'}>
          {t('Vận dụng¦Apply')} <ArrowRight size={18} />
        </a>
      </>
    )
  return (
    <>
      <h2>{t('Ứng dụng thực tế¦Real-world application')}</h2>
      <Quiz item={question(id + '2')} />
      <div className="actions">
        <a href={'#/bank/' + id} className="btn">
          {t('Luyện thêm¦More exercises')}
        </a>
        <a href="#/progress" className="link">
          {t('Xem tiến độ¦View progress')} <ArrowRight size={17} />
        </a>
      </div>
    </>
  )
}
const labs = lessonIds.map((lesson) => ({
  lesson,
  key: lesson + '-lab',
  kind: 'lab',
  difficulty: 'hard',
  prompt: lessons[lesson].title,
}))
const all = [...questions, ...labs]
function Filter({ options, value, change, label }) {
  const { t } = useApp()
  return (
    <select aria-label={t(label)} value={value} onChange={(e) => change(e.target.value)}>
      <option value="">{t(label)}</option>
      {Object.entries(options).map(([key, name]) => (
        <option value={key} key={key}>
          {t(name)}
        </option>
      ))}
    </select>
  )
}
export function Bank() {
  const { id, mode, t, data, latest, wrong } = useApp()
  const preset = lessonIds.includes(id) ? id : ''
  const [sub, change] = useState(lessons[preset]?.sub || '')
  const [lesson, setLesson] = useState(preset)
  const [tab, view] = useState(mode === 'wrong' ? 'wrong' : 'all')
  const [kind, type] = useState('')
  const [difficulty, level] = useState('')
  const [opened, open] = useState('')
  const entries =
    tab === 'history' ? data.history.map((a) => ({ ...all.find((q) => q.key === a.key), attempt: a })) : all
  const items = entries.filter(
    (q) =>
      (!sub || lessons[q.lesson].sub === sub) &&
      (!lesson || q.lesson === lesson) &&
      (!kind || q.kind === kind) &&
      (!difficulty || q.difficulty === difficulty) &&
      (tab !== 'saved' || data.saved.includes(q.key)) &&
      (tab !== 'wrong' || latest.get(q.key)?.ok === false || opened === q.key),
  )
  const tabs = {
    all: 'Tất cả¦All',
    saved: 'Đã lưu¦Saved',
    wrong: 'Câu sai¦Missed',
    history: 'Lịch sử¦History',
  }
  return (
    <>
      <Heading title="Ngân hàng bài tập¦Exercise bank" />
      <div className="filters">
        <SubjectSelect
          value={sub}
          change={(s) => {
            change(s)
            setLesson('')
          }}
        />
        <Filter
          label="Chuyên đề¦Topic"
          value={lesson}
          change={setLesson}
          options={Object.fromEntries(
            lessonIds.filter((i) => !sub || lessons[i].sub === sub).map((i) => [i, lessons[i].topic.title]),
          )}
        />
        <Filter label="Dạng bài¦Type" value={kind} change={type} options={kinds} />
        <Filter label="Độ khó¦Difficulty" value={difficulty} change={level} options={levels} />
      </div>
      <div className="tabs">
        {Object.entries(tabs).map(([k, v]) => (
          <button
            key={k}
            className={tab === k ? 'selected' : ''}
            onClick={() => {
              view(k)
              open('')
            }}
          >
            {t(v)}
            {k === 'wrong' ? ' (' + wrong.length + ')' : ''}
          </button>
        ))}
      </div>
      {!items.length && <div className="panel pad">{t('Chưa có bài phù hợp.¦No matching exercises.')}</div>}
      {items.map((q, i) => {
        const l = lessons[q.lesson]
        const attempt = q.attempt || latest.get(q.key)
        const key = q.attempt ? q.key + i : q.key
        return (
          <section className="panel exercise" key={key}>
            <div className="inline">
              <IconBox sub={l.sub} />
              <button
                className="question-title"
                aria-expanded={opened === key}
                onClick={() => open(opened === key ? '' : key)}
              >
                <small>
                  {t(subject(l.sub).name)} · {t(kinds[q.kind])} · {t(levels[q.difficulty])}
                </small>
                <strong>{t(q.prompt)}</strong>
                {attempt && (
                  <small className={attempt.ok ? 'green' : 'red'}>
                    {t(attempt.ok ? 'Đã đạt¦Passed' : 'Cần ôn¦Review')} ·{' '}
                    {new Date(attempt.date).toLocaleString(data.lang)}
                    {q.attempt && attempt.selected != null ? ' · ' + t(q.choices[attempt.selected]) : ''}
                  </small>
                )}
              </button>
              <Save item={q.key} />
            </div>
            {opened === key &&
              (q.kind === 'lab' ? (
                <a className="btn block" href={'#/lesson/' + q.lesson + '/lab'}>
                  {t('Mở bài thực hành¦Open lab')}
                  <ArrowRight size={16} />
                </a>
              ) : (
                <Quiz item={question(q.key)} />
              ))}
          </section>
        )
      })}
    </>
  )
}
