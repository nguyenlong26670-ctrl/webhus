import { useState } from 'react'
import { ArrowDown, ArrowUp, KeyRound } from 'lucide-react'
import { useApp } from './state'

export function Relations() {
  const { t } = useApp()
  const [buyer, setBuyer] = useState(1)
  const orders = [
    [11, 1],
    [12, 1],
    [13, 2],
  ]
  const matches = orders.filter((row) => row[1] === buyer)
  const names = ['An', 'Bình', 'Chi']
  return (
    <div className="model">
      <h3>{t('Quan hệ một – nhiều¦One-to-many relationship')}</h3>
      <div className="schema">
        <div className="entity">
          <b>customers</b>
          <span>
            <KeyRound size={14} /> id · PK
          </span>
          <span>name</span>
        </div>
        <div className="edge">
          <b>1</b>
          <i />
          <b>N</b>
        </div>
        <div className="entity">
          <b>orders</b>
          <span>
            <KeyRound size={14} /> id · PK
          </span>
          <span>customer_id · FK</span>
        </div>
      </div>
      <p>
        {t(
          'Chọn một khách để tìm các dòng khớp với khóa chính (PK) qua khóa ngoại (FK).¦Choose a customer to match the primary key (PK) to referencing foreign keys (FK).',
        )}
      </p>
      <div className="schema">
        <div className="entity">
          <b>id · name</b>
          {names.map((name, i) => (
            <button key={name} aria-pressed={buyer === i + 1} onClick={() => setBuyer(i + 1)}>
              {i + 1} · {name}
            </button>
          ))}
        </div>
        <div className="edge">
          <i />
        </div>
        <div className="entity">
          <b>id · customer_id</b>
          {orders.map(([order, customer]) => (
            <span key={order} className={customer === buyer ? 'active' : ''}>
              {order} · {customer}
            </span>
          ))}
        </div>
      </div>
      <div className="matched" role="status">
        {names[buyer - 1]} → {matches.length ? matches.map((row) => row[0]).join(', ') : 'NULL'}
        <small>
          INNER JOIN · {matches.length}　 LEFT JOIN · {Math.max(1, matches.length)}
        </small>
      </div>
    </div>
  )
}

export function ShippingModel() {
  const { t } = useApp()
  const [km, setDistance] = useState(4)
  const [express, setExpress] = useState(false)
  return (
    <div className="model">
      <h3>{t('Sơ đồ lớp và lời gọi phương thức¦Class diagram and method dispatch')}</h3>
      <div className="entity middle">
        <b>Checkout</b>
        <span>− policy: Shipping</span>
        <span>+ quote(km): int</span>
      </div>
      <div className="flow">
        <ArrowDown size={17} />
        {t('ủy quyền¦delegates')}
      </div>
      <div className="entity middle">
        <b>«interface» Shipping</b>
        <span>+ fee(km): int</span>
      </div>
      <div className="flow">
        <ArrowUp size={17} />
        implements
        <ArrowUp size={17} />
      </div>
      <div className="policies">
        {['Standard', 'Express'].map((name, i) => (
          <button key={name} aria-pressed={express === !!i} onClick={() => setExpress(!!i)}>
            {name}
            <small>{i ? '20 + 3 × km' : '10 + 2 × km'}</small>
          </button>
        ))}
      </div>
      <label>
        {t('Quãng đường¦Distance')} · {km} km
        <input
          type="range"
          min="0"
          max="100"
          value={km}
          onChange={(e) => setDistance(Number(e.target.value))}
        />
      </label>
      <div className="matched" role="status">
        quote({km}) → {express ? 'Express' : 'Standard'}.fee({km}) = {express ? 20 + 3 * km : 10 + 2 * km}{' '}
        {t('nghìn đồng¦thousand VND')}
      </div>
    </div>
  )
}

export function Intervals({ means, margin }) {
  const { t } = useApp()
  const [index, pick] = useState(0)
  const mean = means[index]
  const hit = Math.abs(mean - 30) <= margin
  const scale = Math.max(...means.map((m) => Math.abs(m - 30))) + margin + 1
  const px = (value) => (value * 50) / scale + '%'
  return (
    <details>
      <summary>{t('Xem 20 khoảng tin cậy đầu tiên¦Inspect the first 20 confidence intervals')}</summary>
      <p>
        {t(
          'Đường dọc là μ = 30 phút. Chọn từng đoạn để kiểm tra hai đầu mút.¦The vertical line is μ = 30 min. Select an interval to inspect its endpoints.',
        )}
      </p>
      <div className="intervals">
        {means.map((m, i) => {
          const covered = Math.abs(m - 30) <= margin
          const range = (m - margin).toFixed(2) + ' – ' + (m + margin).toFixed(2)
          return (
            <button
              key={i}
              aria-label={range}
              title={range}
              aria-pressed={i === index}
              onClick={() => pick(i)}
            >
              <i
                className={covered ? 'hit' : 'miss'}
                style={{ left: px(scale + m - 30 - margin), width: px(2 * margin) }}
              />
            </button>
          )
        })}
      </div>
      <div className="matched" role="status">
        {t('Mẫu¦Sample')} {index + 1} · [{(mean - margin).toFixed(2)}, {(mean + margin).toFixed(2)}] ·{' '}
        {t(hit ? 'Chứa μ¦Covers μ' : 'Trượt μ¦Misses μ')}
      </div>
    </details>
  )
}
