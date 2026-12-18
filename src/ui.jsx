import { useEffect, useRef } from 'react'
import { ArrowRight, ChevronRight, Search, X, Clock3, Check, BookOpen } from 'lucide-react'
import { useApp } from './state'
import { subjects, subject } from './catalog'
import { lessons } from './lessons'

export function Art({ sub }) {
  const i = sub === 'goal' ? 5 : subjects.findIndex((s) => s.id === sub)
  return (
    <span
      aria-hidden="true"
      className="art"
      style={{ backgroundPosition: (i % 3) * 50 + '% ' + (i < 3 ? 0 : 100) + '%' }}
    />
  )
}
export function IconBox({ sub }) {
  return (
    <span className="icon-box" style={{ background: subject(sub).bg }}>
      <Art sub={sub} />
    </span>
  )
}
export function Heading({ title, children }) {
  const { t } = useApp()
  return (
    <div className="heading">
      <h1>{t(title)}</h1>
      {children}
    </div>
  )
}
export function SearchBox({ value, change, placeholder }) {
  const { t } = useApp()
  return (
    <label className="search">
      <Search size={19} />
      <input
        type="search"
        aria-label={t(placeholder)}
        placeholder={t(placeholder)}
        value={value}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  )
}
export function SubjectSelect({ value, change }) {
  const { t } = useApp()
  return (
    <select aria-label={t('Môn học¦Subject')} value={value} onChange={(e) => change(e.target.value)}>
      <option value="">{t('Tất cả môn học¦All subjects')}</option>
      {subjects.map((s) => (
        <option value={s.id} key={s.id}>
          {t(s.name)}
        </option>
      ))}
    </select>
  )
}
export function Modal({ title, close, children }) {
  const ref = useRef(null)
  const { t } = useApp()
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="modal-body">
        <div className="between">
          <h2>{title}</h2>
          <button aria-label={t('Đóng¦Close')} className="icon" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Bar({ value, color }) {
  return (
    <div
      className="bar"
      role="progressbar"
      aria-label={value + '%'}
      aria-valuenow={value}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <i style={{ width: value + '%', background: color }} />
    </div>
  )
}
export function LessonRow({ id, info, href }) {
  const { data, t } = useApp()
  const l = lessons[id]
  return (
    <a className="lesson-row" href={href || '#/lesson/' + id}>
      <IconBox sub={l.sub} />
      <div>
        <strong>{t(l.title)}</strong>
        <small>{info || t(subject(l.sub).name)}</small>
      </div>
      {data.read.includes(id) && <Check size={18} className="green" />}
      <span className="inline time">
        <Clock3 size={15} />
        {l.minutes} {t('phút¦min')}
      </span>
      <ChevronRight size={18} />
    </a>
  )
}
export function Term({ id, close }) {
  const { t } = useApp()
  const l = lessons[id]
  return (
    <Modal title={l.term} close={close}>
      <p>{t(l.meaning)}</p>
      <pre>{l.example}</pre>
      <a className="btn" href={'#/lesson/' + id} onClick={close}>
        <BookOpen size={17} />
        {t('Xem bài học¦View lesson')}
        <ArrowRight size={17} />
      </a>
    </Modal>
  )
}
