import { dueCards } from './recall'
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesColumn,
  Clock3,
  Database,
  Pencil,
  Braces,
  Layers3,
  Coffee,
  ChartPie,
  RotateCcw,
  BookOpen,
  ListChecks,
  CircleCheck,
  Target,
} from 'lucide-react'
import { useApp, dateKey, week } from './state'
import { subjects, subject } from './catalog'
import { lessons, lessonsFor } from './lessons'
import { Art, Bar, Heading, Modal, LessonRow } from './ui'

function WeeklyGoal() {
  const { t, patch, data } = useApp()
  const [editing, edit] = useState(false)
  const [goal, setGoal] = useState(data.goal)
  const today = new Date()
  const days = week(today)
  const count = days.filter((d) => data.days.includes(dateKey(d))).length
  return (
    <section className="panel goal">
      <div className="between">
        <h2>{t('Mục tiêu tuần¦Weekly goal')}</h2>
        <button className="icon" aria-label={t('Sửa mục tiêu¦Edit goal')} onClick={() => edit(true)}>
          <Pencil size={17} />
        </button>
      </div>
      <div className="goal-info">
        <Art sub="goal" />
        <div>
          <div className="goal-count">
            <b>{count}</b> / {data.goal} {t('ngày¦days')}
          </div>
          <small>
            {count >= data.goal
              ? t('Đã đạt mục tiêu!¦Goal reached!')
              : count
                ? t('Duy trì nhịp học nhé!¦Keep it up!')
                : t('Bắt đầu tuần học nào!¦Start your study week!')}
          </small>
        </div>
      </div>
      <div className="week">
        {days.map((d, i) => (
          <div key={i} className={dateKey(d) === dateKey(today) ? 'today' : ''}>
            {t(['T2¦Mo', 'T3¦Tu', 'T4¦We', 'T5¦Th', 'T6¦Fr', 'T7¦Sa', 'CN¦Su'][i])}
            {data.days.includes(dateKey(d)) ? (
              <CircleCheck aria-label={t('Đã học¦Studied')} size={28} fill="var(--brand)" stroke="white" />
            ) : (
              <span>{d.getDate()}</span>
            )}
          </div>
        ))}
      </div>
      {editing && (
        <Modal title={t('Mục tiêu tuần¦Weekly goal')} close={() => edit(false)}>
          <p>
            {t(
              'Một ngày được tính khi bạn đánh dấu đã đọc, ôn thẻ hoặc nộp bài tập. Tuần bắt đầu từ thứ Hai.¦Mark a lesson as read, review a card or submit practice to count a study day. Weeks start on Monday.',
            )}
          </p>
          <label>
            {t('Số ngày học mỗi tuần¦Study days per week')}
            <select value={goal} onChange={(e) => setGoal(Number(e.target.value))}>
              {days.map((_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>
          </label>
          <button
            className="btn"
            onClick={() => {
              patch({ goal })
              edit(false)
            }}
          >
            {t('Lưu mục tiêu¦Save goal')}
          </button>
        </Modal>
      )}
    </section>
  )
}

function SubjectCard({ s }) {
  const { t, data } = useApp()
  const ids = lessonsFor(s.id)
  const read = ids.filter((i) => data.read.includes(i)).length
  const value = Math.round((100 * read) / ids.length)
  return (
    <a className="subject panel" style={{ '--tint': s.bg, '--color': s.color }} href={'#/road/' + s.id}>
      <div className="cover">
        <Art sub={s.id} />
        <ArrowUpRight size={18} />
      </div>
      <div className="card-body">
        <h3>{t(s.name)}</h3>
        <div className="between">
          <small>
            {read}/{ids.length} {t('bài học¦lessons')}
          </small>
          <strong>{value}%</strong>
        </div>
        <Bar value={value} color={s.color} />
      </div>
    </a>
  )
}

export default function Home() {
  const { t, data, wrong } = useApp()
  const due = dueCards(data.review)
  const l = lessons[data.last]
  const s = subject(l.sub)
  const Icon = { db: Database, dsa: Braces, java: Coffee, oop: Layers3, stat: ChartPie }[s.id]
  const pending = subjects.flatMap((s) =>
    lessonsFor(s.id)
      .filter((id) => !data.labs.includes(id))
      .slice(0, 1),
  )
  const date = new Date().toLocaleDateString(data.lang === 'vi' ? 'vi-VN' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return (
    <>
      <Heading title="Tổng quan học tập¦Study overview">
        <div className="inline date">
          <CalendarDays size={18} />
          {date}
        </div>
      </Heading>
      <div className="hero-grid">
        <section className="hero">
          <div className="pill">
            <Icon size={16} />
            {t(s.name)}
          </div>
          <h2>{t(l.title)}</h2>
          <div className="inline meta">
            <Clock3 size={17} />
            {l.minutes} {t('phút¦min')}
            <i />
            <ChartNoAxesColumn size={18} />
            {t('Cơ bản¦Fundamentals')}
          </div>
          <a className="btn" href={'#/' + (data.lastPath || 'lesson/' + data.last)}>
            {t('Học tiếp¦Continue learning')} <ArrowRight size={19} />
          </a>
        </section>
        <WeeklyGoal />
      </div>
      <section>
        <div className="between section-title">
          <h2>{t('Môn học của bạn¦Your subjects')}</h2>
          <a className="link" href="#/road">
            {t('Xem lộ trình¦View roadmap')} <ArrowRight size={17} />
          </a>
        </div>
        <div className="cards">
          {subjects.map((s) => (
            <SubjectCard key={s.id} s={s} />
          ))}
        </div>
      </section>
      <div className="hero-grid bottom">
        <section className="panel list-panel">
          <div className="between">
            <h2 className="inline">
              <ListChecks />
              {t('Bài luyện tập gợi ý¦Suggested practice')}
            </h2>
            <a className="link" href="#/bank">
              {t('Xem tất cả¦View all')}
              <ArrowRight size={16} />
            </a>
          </div>
          {(pending.length ? pending : subjects.map((s) => lessonsFor(s.id)[0])).slice(0, 3).map((id) => (
            <LessonRow key={id} id={id} href={'#/lesson/' + id + '/lab'} />
          ))}
        </section>
        <section className="panel list-panel">
          <h2 className="inline">
            <RotateCcw />
            {t('Cần ôn tập¦To review')}
          </h2>
          {due.length > 0 && (
            <a className="link block" href="#/glossary/due">
              {t('Thẻ đến hạn¦Cards due')} · {due.length} <ArrowRight size={16} />
            </a>
          )}
          {wrong.length ? (
            <>
              {[...new Set(wrong.map((a) => a.lesson))].slice(0, 3).map((id) => (
                <LessonRow
                  key={id}
                  id={id}
                  href={'#/bank/' + id + '/wrong'}
                  info={t('Làm lại câu sai¦Retry missed questions')}
                />
              ))}
              <a href="#/bank/all/wrong" className="link">
                {t('Ôn tất cả¦Review all')} ({wrong.length}) <ArrowRight size={16} />
              </a>
            </>
          ) : (
            <div className="review">
              <span>
                <Target size={23} />
              </span>
              <div>
                <strong>{t('Chưa có câu sai¦No missed questions')}</strong>
                <p>{t('Làm bài tập để tìm kỹ năng cần ôn.¦Practice to identify skills to review.')}</p>
                <a className="link" href="#/bank">
                  <BookOpen size={16} />
                  {t('Chọn bài tập¦Choose practice')}
                </a>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
