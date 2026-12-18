import { useState, useEffect } from 'react'
import { Clock3, Calculator, Plus, X, ArrowRight } from 'lucide-react'
import { useApp } from './state'
import { subjects, subject } from './catalog'
import { questions, question } from './questions'
import { lessons, lessonsFor } from './lessons'
import { gradeExam, gradeTarget } from './scoring'
import { Choices } from './Practice'
import { Heading } from './ui'

const defaults = {
  scale: '10',
  threshold: '',
  rows: [
    { name: 'Quá trình¦Coursework', weight: '20', score: '' },
    { name: 'Giữa kỳ¦Midterm', weight: '30', score: '' },
    { name: 'Cuối kỳ¦Final', weight: '50', score: '' },
  ],
}
function GradeForm({ sub }) {
  const { t, data, patch } = useApp()
  const form = data.grades[sub] || defaults
  function update(changes) {
    patch({ grades: { ...data.grades, [sub]: { ...form, ...changes } } })
  }
  function edit(i, key, value) {
    update({ rows: form.rows.map((r, j) => (j === i ? { ...r, [key]: value } : r)) })
  }
  const result = gradeTarget(form)
  const messages = {
    target: 'Nhập ngưỡng A+ theo quy định của môn.¦Enter the course’s A+ threshold.',
    invalid:
      'Kiểm tra trọng số dương và điểm trong thang đã chọn.¦Use positive weights and scores within the scale.',
    weight: 'Tổng trọng số phải bằng 100%.¦Weights must total 100%.',
  }
  const labels = ['Thành phần¦Component', 'Trọng số %¦Weight %', 'Điểm¦Score']
  return (
    <section className="panel pad">
      <h2 className="inline">
        <Calculator />
        {t('Tính điểm mục tiêu A+¦A+ target calculator')}
      </h2>
      <p className="muted">
        {t(
          'Trọng số mẫu có thể sửa. Để trống điểm chưa có. Mỗi môn lưu riêng.¦Edit the sample weights. Leave unknown scores blank. Each course is saved separately.',
        )}
      </p>
      <div className="two">
        <label>
          {t('Thang điểm¦Scale')}
          <select value={form.scale} onChange={(e) => update({ scale: e.target.value })}>
            {[4, 10, 100].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          {t('Ngưỡng A+¦A+ cutoff')}
          <input
            type="number"
            step="any"
            min="0"
            max={form.scale}
            value={form.threshold}
            onChange={(e) => update({ threshold: e.target.value })}
          />
        </label>
      </div>
      <div className="grade-row">
        {labels.map((x) => (
          <b key={x}>{t(x)}</b>
        ))}
      </div>
      {form.rows.map((r, i) => (
        <div className="grade-row" key={i}>
          {['name', 'weight', 'score'].map((k, j) => (
            <input
              key={k}
              aria-label={t(labels[j]) + ' ' + (i + 1)}
              type={j ? 'number' : 'text'}
              min={0}
              max={j === 1 ? 100 : form.scale}
              step="any"
              value={t(r[k])}
              onChange={(e) => edit(i, k, e.target.value)}
            />
          ))}
          <button
            className="icon"
            aria-label={t('Xóa dòng¦Remove row') + ' ' + (i + 1)}
            disabled={form.rows.length === 1}
            onClick={() => update({ rows: form.rows.filter((_, j) => j !== i) })}
          >
            <X size={17} />
          </button>
        </div>
      ))}
      <button
        className="link"
        onClick={() => update({ rows: [...form.rows, { name: '', weight: '', score: '' }] })}
      >
        <Plus size={17} />
        {t('Thêm thành phần¦Add component')}
      </button>
      <div role="status" className={result.possible === false ? 'warning' : 'callout'}>
        {result.error ? (
          t(messages[result.error])
        ) : (
          <>
            {t('Điểm đã tích lũy¦Weighted points earned')} · {result.earned.toFixed(2)}
            <p>
              <strong>
                {!result.possible
                  ? t(
                      'Mức tối đa có thể đạt thấp hơn ngưỡng A+.¦The highest possible grade is below the cutoff.',
                    )
                  : !result.need
                    ? t('Đã đạt ngưỡng đã nhập.¦Threshold reached.')
                    : t(
                        'Trung bình có trọng số cần đạt ở phần còn lại¦Required weighted average on remaining work',
                      ) +
                      ' ≥ ' +
                      (Math.ceil(result.need * 100 - 1e-8) / 100).toFixed(2) +
                      ' / ' +
                      form.scale}
              </strong>
            </p>
          </>
        )}
      </div>
    </section>
  )
}

function Result({ result }) {
  const { t } = useApp()
  return (
    <div className="panel pad block">
      <h2>
        {t('Kết quả đề mô phỏng¦Mock exam results')} · {result.correct}/{result.keys.length}
      </h2>
      {[...new Set(result.attempts.map((a) => a.lesson))].map((id) => {
        const group = result.attempts.filter((a) => a.lesson === id)
        return (
          <p key={id}>
            <a className="link" href={'#/lesson/' + id}>
              {t(lessons[id].title)} · {group.filter((a) => a.ok).length}/{group.length}{' '}
              <ArrowRight size={16} />
            </a>
          </p>
        )
      })}
      {result.attempts.map((a) => {
        const q = question(a.key)
        return (
          <details key={a.key}>
            <summary className={a.ok ? 'green' : 'red'}>
              {a.ok ? '✓ ' : '✗ '}
              {t(q.prompt)}
            </summary>
            <p>
              {t('Bạn chọn¦Your answer')} · {t(q.choices[a.selected] || 'Bỏ trống¦Blank')}
            </p>
            <b>
              {t('Đáp án¦Answer')} · {t(q.choices[q.answer])}
            </b>
            <p>{t(q.reason)}</p>
          </details>
        )
      })}
    </div>
  )
}

export function ExamClock() {
  const { data, record, page, t } = useApp()
  const exam = data.exam
  const [now, update] = useState(Date.now)
  useEffect(() => {
    if (!exam) return
    function tick() {
      update(Date.now())
    }
    tick()
    const timer = setInterval(tick, 500)
    return () => clearInterval(timer)
  }, [exam?.end])
  useEffect(() => {
    if (!exam || now < exam.end) return
    const result = gradeExam(exam)
    record(result.attempts, { exam: null, exams: [result, ...data.exams] })
  }, [exam, now])
  if (!exam) return null
  const seconds = Math.max(0, Math.ceil((exam.end - now) / 1000))
  return (
    <a className="timer" href="#/exam">
      <Clock3 size={17} />
      {t('Đề mô phỏng¦Mock exam')} · {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
      {page !== 'exam' && <ArrowRight size={16} />}
    </a>
  )
}

export default function Exam() {
  const { t, id, data, patch, record } = useApp()
  const [sub, select] = useState(subject(id) ? id : data.exam?.sub || data.exams[0]?.sub || 'db')
  const [topic, limit] = useState('')
  const [minutes, duration] = useState(10)
  const [calc, show] = useState(false)
  const exam = data.exam
  const pool = questions.filter((q) => lessons[q.lesson].sub === sub && (!topic || q.lesson === topic))
  const previous = data.exams.filter((r) => r.sub === sub)
  function start() {
    const keys = pool.map((q) => q.key)
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[keys[i], keys[j]] = [keys[j], keys[i]]
    }
    patch({ exam: { keys, sub, end: Date.now() + minutes * 60000, answers: {} } })
  }
  if (exam)
    return (
      <>
        <Heading title="Đề mô phỏng¦Mock exam" />
        <p>
          {t(subject(exam.sub).name)} · {Object.keys(exam.answers).length}/{exam.keys.length}{' '}
          {t('câu đã trả lời. Tự nộp khi hết giờ.¦answered. Auto-submits at timeout.')}
        </p>
        {exam.keys.map((key, i) => (
          <section className="panel pad block" key={key}>
            <b className="green">
              {t('Câu¦Question')} {i + 1}
            </b>
            <Choices
              q={question(key)}
              selected={exam.answers[key]}
              select={(v) => patch({ exam: { ...exam, answers: { ...exam.answers, [key]: v } } })}
            />
          </section>
        ))}
        <button
          className="btn block"
          onClick={() => {
            const result = gradeExam(exam)
            record(result.attempts, { exam: null, exams: [result, ...data.exams] })
            select(exam.sub)
            window.scrollTo(0, 0)
          }}
        >
          {t('Nộp đề¦Submit exam')}
        </button>
      </>
    )
  return (
    <>
      <Heading title="Ôn thi¦Exam prep" />
      <div className="tabs">
        {subjects.map((s) => (
          <button
            key={s.id}
            className={sub === s.id ? 'selected' : ''}
            onClick={() => {
              select(s.id)
              limit('')
            }}
          >
            {t(s.name)}
          </button>
        ))}
      </div>
      <div className="tabs">
        <button className={!calc ? 'selected' : ''} onClick={() => show(false)}>
          {t('Đề mô phỏng¦Mock exam')}
        </button>
        <button className={calc ? 'selected' : ''} onClick={() => show(true)}>
          {t('Tính điểm A+¦A+ calculator')}
        </button>
      </div>
      {calc ? (
        <GradeForm sub={sub} />
      ) : (
        <>
          <section className="panel pad">
            <h2>{t('Luyện đề có hẹn giờ¦Timed practice')}</h2>
            <div className="two">
              <label>
                {t('Phạm vi¦Scope')}
                <select value={topic} onChange={(e) => limit(e.target.value)}>
                  <option value="">{t('Tất cả bài đã biên soạn¦All available lessons')}</option>
                  {lessonsFor(sub).map((i) => (
                    <option key={i} value={i}>
                      {t(lessons[i].title)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t('Thời gian (phút)¦Time (minutes)')}
                <select value={minutes} onChange={(e) => duration(Number(e.target.value))}>
                  {[1, 5, 10, 15, 30].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
            </div>
            <button className="btn" onClick={start}>
              {t('Bắt đầu¦Start')} · {pool.length} {t('câu¦questions')} <ArrowRight size={17} />
            </button>
          </section>
          {previous[0] && <Result result={previous[0]} />}
          {previous.slice(1).map((r) => (
            <details key={r.end}>
              <summary>
                {new Date(r.end).toLocaleDateString(data.lang)} · {r.correct}/{r.keys.length}
              </summary>
              <Result result={r} />
            </details>
          ))}
        </>
      )}
    </>
  )
}
