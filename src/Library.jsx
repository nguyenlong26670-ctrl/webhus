import { useState, useEffect } from 'react'
import {
  ChevronDown,
  ArrowRight,
  BookOpen,
  Check,
  ArrowLeft,
  Clock3,
  ArrowUpRight,
  List,
} from 'lucide-react'
import { useApp } from './state'
import { subjects, subject, topics, matches } from './catalog'
import { lessons, lessonsFor, lessonIds } from './lessons'
import { sources } from './sources'
import { Heading, SearchBox, IconBox, Term, Bar } from './ui'

function Topic({ topic, active }) {
  const { t } = useApp()
  const p = topics.find((r) => r.id === topic.prerequisite)
  const l = lessons[topic.lesson]
  return (
    <details className="topic" open={active || undefined} id={topic.id}>
      <summary>
        <span className="number">{topic.number}</span>
        <strong>{t(topic.title)}</strong>
        <small className={l ? 'green' : ''}>
          {l ? t('Có bài học¦Available') : t('Đang biên soạn¦Planned')}
        </small>
        <ChevronDown size={17} />
      </summary>
      <div className="topic-details">
        <p>{t(topic.goal)}</p>
        {p && (
          <p>
            {t('Kiến thức nền · ¦Prerequisite · ')}
            <a className="link" href={p.lesson ? '#/lesson/' + p.lesson : '#/road/' + p.sub + '/' + p.id}>
              {t(p.title)}
            </a>
          </p>
        )}
        {l && (
          <a className="btn" href={'#/lesson/' + topic.lesson}>
            {t(l.title)}
            <ArrowRight size={17} />
          </a>
        )}
      </div>
    </details>
  )
}
export function Road() {
  const { t, id, mode } = useApp()
  const [term, change] = useState('')
  const [track, select] = useState(subject(id) ? id : '')
  useEffect(() => {
    if(mode) document.getElementById(mode)?.scrollIntoView({block:'center'})
  }, [mode])
  const rows = topics.filter(
    (r) =>
      (!track || track === r.sub) &&
      matches(
        term,
        r.title,
        r.goal,
        lessons[r.lesson]?.title,
        lessons[r.lesson]?.term,
        subject(r.sub).name,
        subject(r.sub).code,
        'Chương ' + r.number,
        'Chapter ' + r.number,
      ),
  )
  const areas = [['db'], ['dsa'], ['java', 'oop'], ['stat']]
  return (
    <>
      <Heading title="Lộ trình học tập¦Learning roadmap" />
      <div className="filters">
        <SearchBox
          value={term}
          change={change}
          placeholder="Tìm chương, bài học hoặc kỹ năng¦Search chapters, lessons or skills"
        />
      </div>
      <div className="tabs">
        {[[], ...areas].map((a) => (
          <button
            key={a.join()}
            className={(!track && !a.length) || a.includes(track) ? 'selected' : ''}
            onClick={() => select(a[0] || '')}
          >
            {a.length === 2 ? 'Java & OOP' : a.length ? t(subject(a[0]).name) : t('Tất cả¦All')}
          </button>
        ))}
      </div>
      {['java', 'oop'].includes(track) && (
        <div className="tabs">
          {areas[2].map((s) => (
            <button key={s} className={s === track ? 'selected' : ''} onClick={() => select(s)}>
              {t(subject(s).name)}
            </button>
          ))}
        </div>
      )}
      <p className="muted">
        {t(
          'Lộ trình tham khảo · Thứ tự chương và chuẩn đầu ra của trường đang chờ xác minh.¦Reference curriculum · School chapter order and learning outcomes await verification.',
        )}
      </p>
      {!rows.length && <p>{t('Không tìm thấy chuyên đề.¦No topics found.')}</p>}
      {subjects.map((s) => {
        const group = rows.filter((r) => r.sub === s.id)
        return group.length ? (
          <section className="panel pad block" key={s.id}>
            <h2 className="inline">
              <IconBox sub={s.id} />
              {t(s.name)}
            </h2>
            {group.map((r) => (
              <Topic key={r.id} topic={r} active={mode === r.id || !!term || !!r.lesson} />
            ))}
          </section>
        ) : null
      })}
    </>
  )
}
export function Glossary() {
  const { t } = useApp()
  const [term, search] = useState('')
  const [show, setShow] = useState(null)
  const rows = lessonIds.filter((id) =>
    matches(term, lessons[id].title, lessons[id].term, lessons[id].meaning, lessons[id].topic.title),
  )
  return (
    <>
      <Heading title="Bảng thuật ngữ¦Glossary" />
      <SearchBox
        value={term}
        change={search}
        placeholder="Tìm thuật ngữ Việt hoặc Anh¦Search in English or Vietnamese"
      />
      <div className="two block">
        {rows.map((id) => (
          <button className="panel pad term" key={id} onClick={() => setShow(id)}>
            <strong className="between">
              {lessons[id].term} <ArrowUpRight size={18} />
            </strong>
            <p>{t(lessons[id].meaning)}</p>
          </button>
        ))}
      </div>
      {!rows.length && t('Không tìm thấy thuật ngữ.¦No matching terms.')}
      {show && <Term id={show} close={() => setShow(null)} />}
    </>
  )
}

export function Lesson({ practice }) {
  const { t, id, data, record, mode } = useApp()
  const [open, show] = useState(false)
  const [toc, expand] = useState(false)
  const l = lessons[id]
  const s = subject(l.sub)
  const read = data.read.includes(id)
  return (
    <>
      <a className="link back" href={'#/road/' + s.id}>
        <ArrowLeft size={17} />
        {t(s.name)}
      </a>
      <div className="reader">
        <aside className={'panel toc ' + (toc ? 'expanded' : '')}>
          <button className="between" onClick={() => expand(!toc)}>
            <List size={18} />
            {t('Mục lục môn học¦Subject outline')}
            <ChevronDown size={16} />
          </button>
          <nav>
            {topics
              .filter((r) => r.sub === s.id)
              .map((r) => (
                <a
                  key={r.id}
                  className={id === r.lesson ? 'current' : ''}
                  href={r.lesson ? '#/lesson/' + r.lesson : '#/road/' + s.id + '/' + r.id}
                >
                  {r.number}. {t(r.title)}
                  {data.read.includes(r.lesson) && <Check size={16} />}
                </a>
              ))}
          </nav>
        </aside>
        <article className="panel lesson pad">
          <div className="inline muted">
            <Clock3 size={16} />
            {l.minutes} {t('phút¦min')} · {t('Kiến thức mở rộng¦Further study')}
          </div>
          <h1>{t(l.title)}</h1>
          <div className="tabs">
            {[
              ['', 'Hiểu bản chất¦Understand'],
              ['lab', 'Luyện tập¦Practice'],
              ['apply', 'Vận dụng¦Apply'],
            ].map(([key, title]) => (
              <a
                key={key}
                className={(mode || '') === key ? 'selected' : ''}
                href={'#/lesson/' + id + (key ? '/' + key : '')}
              >
                {t(title)}
              </a>
            ))}
          </div>
          {!mode ? (
            <>
              <h2>{t(l.hook)}</h2>
              <p>{t(l.intuition)}</p>
              <div className="callout">
                <button className="link" onClick={() => show(true)}>
                  <BookOpen size={16} />
                  {l.term}
                </button>
                <p>{t(l.meaning)}</p>
              </div>
              <p>{t(l.rule)}</p>
              <h2>{t('Ví dụ từng bước¦Worked example')}</h2>
              <pre>{l.example}</pre>
              <ol>
                {l.steps.map((step) => (
                  <li key={step}>{t(step)}</li>
                ))}
              </ol>
              <div className="warning">
                <b>{t('Lỗi thường gặp¦Common pitfall')}</b>
                <p>{t(l.trap)}</p>
              </div>
              <div className="actions">
                <button
                  className="btn secondary"
                  disabled={read}
                  onClick={() => record([], { read: [...data.read, id] })}
                >
                  <Check size={17} />
                  {read ? t('Đã đọc¦Read') : t('Đánh dấu đã đọc¦Mark as read')}
                </button>
                <a
                  className="btn"
                  href={'#/lesson/' + id + '/lab'}
                  onClick={() => !read && record([], { read: [...data.read, id] })}
                >
                  {t('Luyện tập¦Practice')}
                  <ArrowRight size={18} />
                </a>
              </div>
            </>
          ) : (
            practice
          )}
          <div className="sources">
            <h3>{t('Tài liệu của bài¦Lesson resources')}</h3>
            {sources[id].map((item, i) => (
              <div key={item.url}>
                <a className="link" href={item.url} target="_blank" rel="noreferrer">
                  {item.name} <ArrowUpRight size={16} />
                </a>
                <small>
                  {i ? t('Luyện tập¦Practice') : t('Đọc sâu¦Further reading')} · {t(item.guide)}
                </small>
              </div>
            ))}
          </div>
          <a className="link" href={'#/lesson/' + l.related}>
            {t('Bài liên quan · ¦Related · ')}
            {t(lessons[l.related].title)}
            <ArrowRight size={17} />
          </a>
          {open && <Term id={id} close={() => show(false)} />}
        </article>
      </div>
    </>
  )
}
export function Progress() {
  const { t, data, latest, wrong } = useApp()
  return (
    <>
      <Heading title="Tiến độ học tập¦Learning progress" />
      <div className="stats">
        {[
          [data.read.length + '/' + lessonIds.length, 'Bài đã đọc¦Lessons read'],
          [data.labs.length, 'Bài thực hành đạt¦Labs passed'],
          [[...latest.values()].filter((a) => a.ok).length, 'Bài trả lời đúng¦Correct responses'],
          [wrong.length, 'Cần ôn tập¦To review'],
        ].map(([value, name]) => (
          <div className="panel pad" key={name}>
            <b>{value}</b>
            {t(name)}
          </div>
        ))}
      </div>
      <p className="muted">
        {t(
          'Mỗi kỹ năng gồm 4 câu hỏi và 1 bài thực hành. Tỷ lệ dựa trên kết quả gần nhất của từng bài.¦Each skill includes 4 questions and 1 lab. Rates use the latest result for each activity.',
        )}
      </p>
      {subjects.map((s) => (
        <section className="panel pad block" key={s.id}>
          <h2 className="inline">
            <IconBox sub={s.id} />
            {t(s.name)}
          </h2>
          {lessonsFor(s.id).map((id) => {
            const attempts = [...latest.values()].filter((a) => a.lesson === id)
            const score = attempts.filter((a) => a.ok).length * 20
            const retry = attempts.some((a) => !a.ok)
            return (
              <div className="skill" key={id}>
                <a href={'#/lesson/' + id}>
                  {t(lessons[id].title)}
                  <small>{data.read.includes(id) ? t('Đã đọc¦Read') : t('Chưa đọc¦Unread')}</small>
                </a>
                <Bar value={score} color={s.color} />
                <b>{score}%</b>
                <a className="link" href={retry ? '#/bank/' + id + '/wrong' : '#/lesson/' + id + '/lab'}>
                  {retry ? t('Ôn lại¦Review') : score >= 80 ? t('Vững¦Strong') : t('Luyện tập¦Practice')}
                </a>
              </div>
            )
          })}
        </section>
      ))}
    </>
  )
}
