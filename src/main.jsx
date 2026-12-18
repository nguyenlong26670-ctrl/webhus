import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import {
  LayoutDashboard,
  Map,
  BookOpenCheck,
  ClipboardList,
  ChartNoAxesCombined,
  BookMarked,
  Globe,
  ChevronDown,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import './style.css'
import { Context, useStore, useApp } from './state'
import { lessons } from './lessons'
import { Glossary } from './Recall'
import Home from './Home'
import { Road, Lesson, Progress } from './Library'
import { Bank, Practice } from './Practice'
import Exam, { ExamClock } from './Exam'

const links = [
  ['home', 'Tổng quan¦Overview', LayoutDashboard, Home],
  ['road', 'Lộ trình¦Roadmap', Map, Road],
  ['bank', 'Bài tập¦Exercises', BookOpenCheck, Bank],
  ['exam', 'Ôn thi¦Exam prep', ClipboardList, Exam],
  ['progress', 'Tiến độ¦Progress', ChartNoAxesCombined, Progress],
  ['glossary', 'Thuật ngữ¦Glossary', BookMarked, Glossary],
]
function Header() {
  const { page, t, data, patch } = useApp()
  const [open, menu] = useState(false)
  return (
    <header>
      <div className="wrap header">
        <a href="#/home" className="logo" onClick={() => menu(false)}>
          <img alt="" src="/logo.svg" />
          Study<span>Hub</span>
        </a>
        <nav className={open ? 'show' : ''}>
          {links.map(([key, label, Icon]) => (
            <a
              key={key}
              href={'#/' + key}
              aria-current={(page === 'lesson' ? 'road' : page) === key ? 'page' : undefined}
              onClick={() => menu(false)}
            >
              <Icon size={18} />
              {t(label)}
            </a>
          ))}
        </nav>
        <div className="utilities">
          <label className="language">
            <Globe size={18} />
            {data.lang.toUpperCase()}
            <ChevronDown size={14} />
            <select
              aria-label="Tiếng Việt / English"
              value={data.lang}
              onChange={(e) => patch({ lang: e.target.value })}
            >
              <option value="vi">Tiếng Việt</option>
              <option value="en">English</option>
            </select>
          </label>
          <div className="divider" />
          <a className="avatar" href="#/progress" aria-label={t('Tiến độ cá nhân¦My progress')}>
            <GraduationCap size={23} />
          </a>
          <button className="icon menu" aria-label="Menu" aria-expanded={open} onClick={() => menu(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function App() {
  const store = useStore()
  const { page, id, path, t } = store
  const Page = links.find((link) => link[0] === page)?.[3] || Home
  return (
    <Context.Provider value={store}>
      <Header />
      <ExamClock />
      <main className="wrap" key={path}>
        {store.storageError && (
          <div role="alert" className="warning">
            {t(
              'Bộ nhớ trình duyệt không khả dụng. Hãy kiểm tra dung lượng trước khi tải lại.¦Browser storage unavailable. Check free space before reloading.',
            )}
          </div>
        )}
        {page === 'lesson' && Object.hasOwn(lessons, id) ? <Lesson practice={<Practice />} /> : <Page />}
      </main>
    </Context.Provider>
  )
}
createRoot(document.getElementById('root')).render(<App />)
