import { Relations, ShippingModel, Intervals } from './Models'
import { useState, useMemo } from 'react'
import { Play, ArrowRight, RotateCcw, CircleCheck, CircleX } from 'lucide-react'
import { useApp } from './state'
import { programs } from './java'
import { lessons } from './lessons'

const base = '\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id'
const sql = {
  join: {
    task: 'Dự đoán số dòng rồi chạy INNER JOIN. Sửa truy vấn để lấy tên khách và mã đơn của mọi khách, kể cả người chưa mua.¦Predict the row count and run INNER JOIN. Edit the query to return name and order ID for every customer, including non-buyers.',
    start: 'SELECT c.name, o.id' + base.replace('LEFT', 'INNER'),
    solution: 'SELECT c.name, o.id' + base,
    hint: 'Đặt bảng cần giữ ở bên trái. Kiểm tra Chi có mã đơn NULL.¦Keep the required table on the left. Look for Chi with a NULL order ID.',
  },
  group: {
    task: 'Trả hai cột mã khách, số đơn thật cho từng khách, kể cả người chưa mua.¦Return two columns, customer ID and actual order count per customer, including non-buyers.',
    start: 'SELECT c.id, COUNT(*)' + base + '\nGROUP BY c.name',
    solution: 'SELECT c.id, COUNT(o.id)' + base + '\nGROUP BY c.id',
    hint: 'Nhóm theo khóa chính, chỉ đếm mã đơn khác NULL.¦Group by primary key and count only non-null order IDs.',
  },
}
function Tables({ columns, rows }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((v, j) => (
                <td key={j}>{v ?? <em>NULL</em>}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
function runSql(code, solution) {
  const worker = new Worker(new URL('./sql.worker.js', import.meta.url), { type: 'module' })
  return new Promise((resolve) => {
    function end(value) {
      clearTimeout(timer)
      worker.terminate()
      resolve(value)
    }
    const timer = setTimeout(() => end({ error: 'Resource limit' }), 3000)
    worker.onmessage = (e) => end(e.data)
    worker.onerror = () => end({ error: 'SQLite worker error' })
    worker.postMessage({ code, solution })
  })
}
function Check({ ok }) {
  return ok ? <CircleCheck className="green" size={19} /> : <CircleX className="red" size={19} />
}
function Feedback({ result, problem }) {
  const { t, id } = useApp()
  if (result.error)
    return (
      <div className="warning" role="alert">
        <strong>{t('Chưa chạy được¦Could not run')}</strong>
        <pre>{result.error}</pre>
        {t(
          result.error === 'Resource limit'
            ? 'Đã vượt giới hạn. Kiểm tra điều kiện dừng và kích thước kết quả.¦Limit reached. Check termination and output size.'
            : sql[id]
              ? 'Kiểm tra tên cột và chỉ dùng một lệnh SELECT.¦Check column names and use a single SELECT.'
              : result.error.includes('error:')
                ? 'Kiểm tra cú pháp và kiểu dữ liệu ở dòng được chỉ ra trong Main.java. Mã của bạn đặt sau import và khai báo lớp.¦Check syntax and types at the reported Main.java line. Your code follows imports and the class declaration.'
                : 'Kiểm tra máy chủ Java 21, Bubblewrap và giới hạn chạy trong README.¦Check the Java 21 server, Bubblewrap and runtime limits in the README.',
        )}
      </div>
    )
  return (
    <div className="block" aria-live="polite">
      {result.output && <pre>{result.output}</pre>}
      {result.results?.map((r) => (
        <div className="case" key={r.input}>
          <strong className="inline">
            <Check ok={r.ok} />
            <code>{r.input}</code>
          </strong>
          <small>
            {t('Mong đợi¦Expected')} · {r.expected}　{t('Thực tế¦Actual')} · {r.actual}
          </small>
        </div>
      ))}
      {id === 'list' &&
        result.results?.some((r) => r.actual.startsWith('ArrayIndexOutOfBoundsException')) && (
          <p>
            {t(
              'ArrayIndexOutOfBoundsException là lớp con của IndexOutOfBoundsException. Danh sách rỗng không có phần tử tại chỉ số 0.¦ArrayIndexOutOfBoundsException is a subtype of IndexOutOfBoundsException. An empty list has no element at index 0.',
            )}
          </p>
        )}
      {result.tests?.map((test, i) => (
        <div key={i}>
          <strong className="inline">
            <Check ok={test.ok} />
            {i
              ? t('Thêm khách tên An và hai đơn của Bình¦Add another An and two orders for Bình')
              : t('Dữ liệu mẫu¦Sample data')}{' '}
            · {test.rows.length} {t('dòng¦rows')}
          </strong>
          <Tables {...test} />
          {!test.ok && (
            <details>
              <summary>{t('Kết quả mong đợi¦Expected result')}</summary>
              <Tables columns={id === 'join' ? ['name', 'id'] : ['id', 'count']} rows={test.expected} />
            </details>
          )}
        </div>
      ))}
      <div className={result.ok ? 'callout' : 'warning'}>
        <b>
          {t(
            result.ok
              ? 'Đạt mọi ca kiểm thử¦All cases passed'
              : 'Kiểm tra lại cách thực hiện¦Check your implementation',
          )}
        </b>
        <p>{t(result.ok ? lessons[id].steps.at(-1) : problem.hint)}</p>
      </div>
    </div>
  )
}

function CodeLab({ report }) {
  const { t, id, data, draft } = useApp()
  const problem = sql[id] || programs[id]
  const code = data.drafts[id] ?? problem.start
  const [result, setResult] = useState(null)
  const [running, run] = useState(false)
  const [hint, reveal] = useState(0)
  async function execute() {
    run(true)
    try {
      const output = sql[id]
        ? await runSql(code, problem.solution)
        : await fetch('/api/java', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Study': 'practice' },
            body: JSON.stringify({ lesson: id, code }),
          }).then((r) => r.json())
      const tests = output.tests || output.results
      const ok = !!tests?.length && tests.every((r) => r.ok)
      setResult({ ...output, ok })
      if (tests || output.error?.includes('error:') || (sql[id] && !output.error?.includes('worker')))
        report(ok)
    } catch {
      setResult({ error: 'Server unavailable' })
    } finally {
      run(false)
    }
  }
  function edit(value) {
    draft(id, value)
    setResult(null)
  }
  return (
    <section>
      {sql[id] && <Relations />}
      {id === 'ship' && <ShippingModel />}
      {problem.given && <pre>{problem.given}</pre>}
      <p>
        <b>{t(problem.task)}</b>
      </p>
      {id === 'join' && (
        <div className="two">
          {['INNER', 'LEFT'].map((k) => (
            <label key={k}>
              {k} JOIN · {t('Số dòng dự đoán¦Predicted rows')}
              <input
                type="number"
                min="0"
                value={data.drafts[k] ?? ''}
                onChange={(e) => draft(k, e.target.value)}
              />
              {result?.tests && (
                <small>
                  {data.drafts[k] && <Check ok={Number(data.drafts[k]) === (k === 'INNER' ? 3 : 4)} />}
                  {t('Đáp án¦Answer')} · {k === 'INNER' ? '2 + 1 + 0 = 3' : '2 + 1 + 1 = 4'}
                </small>
              )}
            </label>
          ))}
        </div>
      )}
      <small>
        {t(
          sql[id]
            ? 'SQLite · 1 SELECT, tối đa 2.000 ký tự, 50 dòng, 10 cột, 3 giây. Chấm theo giá trị, bỏ qua thứ tự dòng.¦SQLite · 1 SELECT, up to 2,000 characters, 50 rows, 10 columns, 3 seconds. Values graded irrespective of row order.'
            : 'Java 21 · Thành viên lớp Main, đã import java.util.*. Tối đa 5.000 ký tự, 64 MB heap, 5 giây CPU mỗi pha. Chấm đầu ra.¦Java 21 · Main class members, java.util.* imported. Up to 5,000 characters, 64 MB heap, 5 CPU seconds per phase. Output tests.',
        )}
      </small>
      <textarea
        className="editor"
        spellCheck={false}
        aria-label={sql[id] ? 'SQL' : 'Java'}
        disabled={running}
        rows={Math.max(5, Math.min(14, code.split('\n').length + 1))}
        maxLength={sql[id] ? 2000 : 5000}
        value={code}
        onChange={(e) => edit(e.target.value)}
      />
      <div className="actions">
        <button className="btn" onClick={execute} disabled={running}>
          <Play size={17} />
          {running ? t('Đang chạy…¦Running…') : t('Chạy thử¦Run code')}
        </button>
        <button className="link" disabled={running} onClick={() => edit(problem.start)}>
          <RotateCcw size={15} />
          {t('Đặt lại¦Reset')}
        </button>
        {hint < 2 && (
          <button className="link" onClick={() => reveal(hint + 1)}>
            {t('Gợi ý¦Hint')} {hint + 1}
          </button>
        )}
      </div>
      {hint > 0 && <p>{t(problem.hint)}</p>}
      {hint > 1 && <p>{t(lessons[id].trap)}</p>}
      {result && <Feedback result={result} problem={problem} />}
      <details className="solution">
        <summary>{t('Xem lời giải¦View solution')}</summary>
        <pre>{problem.solution}</pre>
        <p>{t(lessons[id].rule)}</p>
        <button className="link" disabled={running} onClick={() => edit(problem.solution)}>
          {t('Đưa vào trình soạn thảo¦Load into editor')}
        </button>
      </details>
    </section>
  )
}

function Binary() {
  const { t, data, draft } = useApp()
  const values = data.drafts.values ?? '2, 4, 7, 9, 13, 16, 21'
  const target = data.drafts.target ?? '16'
  const a = values.trim() ? values.split(',').map((s) => (s.trim() ? Number(s) : NaN)) : []
  const x = Number(target)
  const [step, setStep] = useState(0)
  const [wrong, warn] = useState(false)
  const valid =
    a.length <= 30 &&
    target !== '' &&
    Number.isSafeInteger(x) &&
    a.every((v, i) => Number.isSafeInteger(v) && (!i || v >= a[i - 1]))
  let left = 0,
    right = a.length - 1,
    mid = -1,
    found = false
  for (let i = 0; i <= step && left <= right; i++) {
    mid = Math.floor((left + right) / 2)
    if (i === step) break
    if (a[mid] === x) {
      found = true
      break
    }
    if (a[mid] < x) left = mid + 1
    else right = mid - 1
  }
  function reset() {
    setStep(0)
    warn(false)
  }
  const answer = a[mid] === x ? 1 : a[mid] < x ? 2 : 0
  return (
    <div className="sim">
      <h3>{t('Mô phỏng tìm kiếm¦Search simulator')}</h3>
      <div className="two">
        <label>
          {t('Mảng tăng dần, tối đa 30 số nguyên¦Sorted array, up to 30 integers')}
          <input
            value={values}
            onChange={(e) => {
              draft('values', e.target.value)
              reset()
            }}
          />
        </label>
        <label>
          {t('Giá trị cần tìm¦Target')}
          <input
            type="number"
            value={target}
            onChange={(e) => {
              draft('target', e.target.value)
              reset()
            }}
          />
        </label>
      </div>
      {!valid ? (
        <p className="red">
          {t(
            'Nhập số nguyên theo thứ tự tăng dần, cách nhau bằng dấu phẩy.¦Enter ascending comma-separated integers.',
          )}
        </p>
      ) : (
        <>
          <div className="array">
            {a.map((v, i) => (
              <span key={i} className={i < left || i > right ? 'discard' : i === mid ? 'middle' : ''}>
                {v}
                <small>{i}</small>
              </span>
            ))}
          </div>
          <p>
            left = {left}　mid = {left > right ? '—' : mid}　right = {right} · {step} {t('bước¦steps')}
          </p>
          {found || left > right ? (
            <strong>
              {t('Kết quả¦Result')} · {found ? mid : -1}
            </strong>
          ) : (
            <>
              <b>{t('Bước tiếp theo là gì?¦What happens next?')}</b>
              <div className="actions">
                {['right = mid − 1', 'return mid', 'left = mid + 1'].map((v, i) => (
                  <button
                    className="btn secondary"
                    key={v}
                    onClick={() => {
                      warn(i !== answer)
                      if (i === answer) setStep(step + 1)
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
              {wrong && (
                <p className="red">
                  {t('So sánh lại¦Compare again')} · {a[mid]} {['>', '=', '<'][answer]} {x}
                </p>
              )}
            </>
          )}
          <button className="link" onClick={reset}>
            {t('Làm lại¦Restart')}
          </button>
        </>
      )}
    </div>
  )
}
function Stats({ report }) {
  const { t, id, draft, data } = useApp()
  const [seed, reroll] = useState(1)
  const n = Number(data.drafts.n || 25)
  const ci = id === 'ci'
  const sim = useMemo(() => {
    if (!ci) return null
    const means = []
    const bins = Array(24).fill(0)
    let hits = 0,
      first = []
    const margin = (1.96 * 10) / Math.sqrt(n)
    for (let i = 0; i < 500; i++) {
      const sample = Array.from(
        { length: n },
        () => 30 + 10 * Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()),
      )
      if (!i) first = sample
      const mean = sample.reduce((s, x) => s + x, 0) / n
      if (i < 20) means.push(mean)
      if (Math.abs(mean - 30) <= margin) hits++
      bins[Math.max(0, Math.min(23, Math.floor(mean - 18)))]++
    }
    return { bins, hits, margin, first, means }
  }, [ci, n, seed])
  const [input, setInput] = useState('')
  const [result, mark] = useState(null)
  const expected = ci ? sim.margin : 60
  const interpretation = data.drafts[id + 'interpret'] ?? ''
  const answer = ci ? 'coverage' : 'base'
  return (
    <>
      {ci ? (
        <>
          <p>
            {t(
              '500 mẫu độc lập từ tổng thể chuẩn có μ = 30 và σ = 10 phút. Mỗi cột đếm số trung bình mẫu trong khoảng 1 phút, hai cột biên gộp cả phần đuôi.¦500 independent samples from a normal population with μ = 30 and σ = 10 minutes. Bars count sample means in one-minute bins, with tails in edge bins.',
            )}
          </p>
          <label>
            n = {n}
            <input
              type="range"
              min="5"
              max="100"
              step="5"
              value={n}
              onChange={(e) => {
                draft('n', e.target.value)
                mark(null)
              }}
            />
          </label>
          <div
            className="histogram"
            role="img"
            aria-label={t('Phân phối trung bình mẫu¦Distribution of sample means')}
          >
            {sim.bins.map((v, i) => (
              <i
                key={i}
                style={{ height: (v / Math.max(220, ...sim.bins)) * 100 + '%' }}
                title={18 + i + ' min · ' + v}
              />
            ))}
          </div>
          <div className="between">
            <small>18</small>
            <small>30 min</small>
            <small>42</small>
          </div>
          <p>
            {t('Khoảng chứa μ¦Intervals covering μ')} · {sim.hits}/500 ({(sim.hits / 5).toFixed(1)}%)
          </p>
          <button className="link" onClick={() => reroll(seed + 1)}>
            <RotateCcw size={16} />
            {t('Lấy mẫu lại¦Resample')}
          </button>
          <Intervals means={sim.means} margin={sim.margin} />
          <details>
            <summary>{t('Xem mẫu đầu (phút)¦First sample (minutes)')}</summary>
            {sim.first.map((v) => v.toFixed(1)).join(', ')}
          </details>
        </>
      ) : (
        <Tables
          columns={[t('Nhóm¦Group'), t('Giỏi¦Excel'), t('Còn lại¦Others')]}
          rows={[
            [t('Học nhóm¦Group study'), 18, 12],
            [t('Tự học¦Solo'), 22, 48],
          ]}
        />
      )}
      <label>
        {t(
          ci
            ? 'Biên sai số 95% cho n đang chọn (phút, làm tròn 2 chữ số)¦95% margin for current n (minutes, two decimals)'
            : 'Tỷ lệ đạt giỏi trong số người học nhóm (%)¦Percent excelling among group learners (%)',
        )}
        <input
          inputMode="decimal"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            mark(null)
          }}
        />
      </label>
      <label>
        {t('Diễn giải trong ngữ cảnh¦Interpret in context')}
        <select
          value={interpretation}
          onChange={(e) => {
            draft(id + 'interpret', e.target.value)
            mark(null)
          }}
        >
          <option value="">{t('Chọn cách diễn giải¦Select interpretation')}</option>
          {ci ? (
            <>
              <option value="people">
                {t('95% sinh viên đi học trong khoảng này¦95% of student commutes fall inside')}
              </option>
              <option value="coverage">
                {t(
                  'Khoảng 95% các khoảng sẽ chứa trung bình thật khi lặp lấy mẫu¦About 95% of intervals cover the true mean over repeated sampling',
                )}
              </option>
            </>
          ) : (
            <>
              <option value="base">
                {t(
                  'Cứ 10 người học nhóm có 6 người đạt giỏi trong mẫu¦6 in 10 group learners excel in this sample',
                )}
              </option>
              <option value="reverse">
                {t('6 trong 10 người giỏi học nhóm¦6 in 10 top students study in groups')}
              </option>
            </>
          )}
        </select>
      </label>
      <button
        className="btn"
        disabled={!input.trim() || !interpretation}
        onClick={() => {
          const numeric = Math.abs(Number(input.replace(',', '.')) - expected) < 0.0051
          const ok = numeric && interpretation === answer
          mark({ ok, numeric })
          report(ok)
        }}
      >
        {t('Kiểm tra¦Check answer')}
      </button>
      {result && (
        <p role="status" className={result.ok ? 'callout' : 'warning'}>
          {t(
            result.ok
              ? 'Chính xác!¦Correct!'
              : result.numeric
                ? 'Cần xem lại cách diễn giải.¦Review the interpretation.'
                : 'Kiểm tra lại phép tính.¦Check your calculation.',
          )}{' '}
          {t(lessons[id].trap)}
        </p>
      )}
      <details>
        <summary>{t('Gợi ý 1¦Hint 1')}</summary>
        {t(lessons[id].rule)}
        <details>
          <summary>{t('Gợi ý 2¦Hint 2')}</summary>
          {t(lessons[id].steps[0])}
        </details>
      </details>
      <details>
        <summary>{t('Xem lời giải¦View solution')}</summary>
        {ci ? '1.96 × 10 / √' + n + ' = ' + expected.toFixed(2) : '18 / (18 + 12) × 100 = 60%'}
        <p>{t(lessons[id].intuition)}</p>
      </details>
    </>
  )
}
export function Lab() {
  const { id, record } = useApp()
  function report(ok) {
    record([{ key: id + '-lab', lesson: id, ok }], (prev) => ({
      labs: ok ? [...new Set([...prev.labs, id])] : prev.labs,
    }))
  }
  return (
    <>
      {id === 'binary' && <Binary />}
      {lessons[id].sub === 'stat' ? <Stats report={report} /> : <CodeLab report={report} />}
    </>
  )
}
