import { useState } from 'react'
import { ArrowRight, ArrowUpRight, RotateCcw, Check, Layers3 } from 'lucide-react'
import { useApp } from './state'
import { subject, matches } from './catalog'
import { cards, schedule, dueCards, intervals } from './recall'
import { Heading, Modal, SearchBox, SubjectSelect } from './ui'
import { lessons } from './lessons'

export function CardLink({ card }) {
  const { t } = useApp()
  return (
    <a
      className="link"
      href={card.lesson ? '#/lesson/' + card.lesson : '#/road/' + card.sub + '/' + card.id}
    >
      {t(card.lesson ? 'Xem bài học¦View lesson' : 'Xem chuyên đề¦View topic')}
      <ArrowRight size={16} />
    </a>
  )
}
export function RecallBox({ card, advance }) {
  const { t, data, record } = useApp()
  const [visible, reveal] = useState(false)
  const previous = data.review[card.id]
  const next = schedule(previous, true)
  function rate(remembered) {
    record([], (prev) => ({
      review: { ...prev.review, [card.id]: schedule(prev.review[card.id], remembered) },
    }))
    reveal(false)
    advance?.()
  }
  return (
    <div className="recall">
      <h3>{t(card.front)}</h3>
      {previous && (
        <small>
          {t('Lịch ôn¦Review due')} ·{' '}
          {new Date(previous.due).toLocaleString(data.lang, { dateStyle: 'medium', timeStyle: 'short' })}
        </small>
      )}
      {!visible ? (
        <button className="btn secondary" onClick={() => reveal(true)}>
          {t('Hiện đáp án¦Reveal answer')}
        </button>
      ) : (
        <>
          <p>{t(card.back)}</p>
          <div className="actions">
            <button className="btn secondary" onClick={() => rate(false)}>
              <RotateCcw size={16} />
              {t('Ôn lại sau 10 phút¦Again in 10 min')}
            </button>
            <button className="btn" onClick={() => rate(true)}>
              <Check size={16} />
              {t('Đã nhớ¦Got it')} · +{intervals[next.stage]} {t('ngày¦day(s)')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
function Session({ deck, stop }) {
  const { t } = useApp()
  const [pos, go] = useState(0)
  const card = deck[pos]
  return (
    <div className="panel pad block">
      <div className="between">
        <strong>
          {t('Phiên ôn tập¦Review session')} · {pos}/{deck.length}
        </strong>
        <button className="link" onClick={stop}>
          {t('Về danh mục¦Back to list')}
        </button>
      </div>
      {card ? (
        <div key={card.id}>
          <p className="muted">
            {t(subject(card.sub).name)} · {t(card.title)}
          </p>
          <RecallBox card={card} advance={() => go(pos + 1)} />
          <CardLink card={card} />
        </div>
      ) : (
        <div className="callout" role="status">
          {t(
            'Hoàn thành phiên ôn. Lịch ôn mới đã được lưu theo từng thẻ.¦Session complete. Next reviews have been scheduled for each card.',
          )}
        </div>
      )}
    </div>
  )
}
export function Glossary() {
  const { t, data, id } = useApp()
  const [term, search] = useState('')
  const [sub, select] = useState('')
  const [show, open] = useState(null)
  const [deck, start] = useState(() => (id === 'due' ? dueCards(data.review) : null))
  const rows = cards.filter(
    (c) =>
      (!sub || sub === c.sub) &&
      matches(term, c.title, c.term, c.definition, lessons[c.lesson]?.title, c.front, c.back),
  )
  const due = dueCards(data.review).filter((c) => rows.includes(c))
  const fresh = rows.filter((c) => !data.review[c.id])
  const study = [...due, ...fresh, ...rows.filter((c) => data.review[c.id] && !due.includes(c))]
  return (
    <>
      <Heading title="Bảng thuật ngữ¦Glossary" />
      {deck ? (
        <Session deck={deck} stop={() => start(null)} />
      ) : (
        <>
          <div className="filters">
            <SearchBox
              value={term}
              change={search}
              placeholder="Tìm thuật ngữ Việt hoặc Anh¦Search in English or Vietnamese"
            />
            <SubjectSelect value={sub} change={select} />
          </div>
          <div className="actions">
            <button disabled={!rows.length} className="btn" onClick={() => start(study.slice(0, 10))}>
              <Layers3 size={18} />
              {t('Ôn nhanh¦Quick review')} · {Math.min(rows.length, 10)} {t('thẻ¦cards')}
            </button>
            <button disabled={!due.length} className="btn secondary" onClick={() => start(due)}>
              {t('Đến hạn¦Due now')} · {due.length}
            </button>
          </div>
          <div className="two block">
            {rows.map((c) => (
              <button className="panel pad term" key={c.id} onClick={() => open(c)}>
                <small>{t(subject(c.sub).name)}</small>
                <strong className="between">
                  {t(c.term)} <ArrowUpRight size={18} />
                </strong>
                <p>{t(c.definition)}</p>
              </button>
            ))}
          </div>
          {!rows.length && t('Không tìm thấy thuật ngữ.¦No matching terms.')}
          {show && (
            <Modal title={t(show.term)} close={() => open(null)}>
              <p>{t(show.definition)}</p>
              {show.lesson && <pre>{lessons[show.lesson].example}</pre>}
              <RecallBox card={show} />
              <CardLink card={show} />
            </Modal>
          )}
        </>
      )}
    </>
  )
}
