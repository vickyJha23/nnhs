import { useEffect, useMemo, useRef, useState } from 'react'
import { BookA, CheckCircle2, Circle, Pause, Play, Plus, RotateCcw, Target, Timer, Trash2 } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Confetti from '../fx/Confetti'
import { words } from '../../data/wordsData'

const MODES = { focus: { label: 'Focus', mins: 25, color: '#a51f2b' }, short: { label: 'Short break', mins: 5, color: '#1f8f4e' }, long: { label: 'Long break', mins: 15, color: '#1f5fa8' } }

function PomodoroTimer() {
  const [mode, setMode] = useState('focus')
  const [left, setLeft] = useState(MODES.focus.mins * 60)
  const [running, setRunning] = useState(false)
  const [rounds, setRounds] = useState(0)
  const [done, setDone] = useState(false)
  const total = MODES[mode].mins * 60

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [running])

  useEffect(() => {
    if (left > 0) return
    setRunning(false)
    setDone(true)
    if (mode === 'focus') setRounds((r) => r + 1)
    setLeft(total)
  }, [left, mode, total])

  const baseTitle = useRef(document.title)
  useEffect(() => {
    if (running) document.title = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')} · Focus — NNHS`
    else document.title = baseTitle.current
  }, [left, running])
  useEffect(() => () => {
    document.title = baseTitle.current
  }, [])

  const switchMode = (m) => {
    setMode(m)
    setRunning(false)
    setLeft(MODES[m].mins * 60)
  }
  const r = 88
  const c = 2 * Math.PI * r
  const pct = 1 - left / total

  return (
    <div className="flex h-full flex-col rounded-3xl border border-stone bg-white p-6 shadow-[0_25px_50px_-35px_rgb(11_31_58/0.5)] sm:p-7">
      <h3 className="flex items-center gap-2 text-[1.3rem]">
        <Timer className="text-crimson" size={22} aria-hidden="true" /> Focus Timer
      </h3>
      <p className="mt-1 text-[0.85rem] text-muted">Study for 25 minutes, then take a short break.</p>
      <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-full bg-sand p-1" role="tablist" aria-label="Timer mode">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} role="tab" aria-selected={mode === k} type="button" onClick={() => switchMode(k)} className={`h-9 rounded-full text-[0.75rem] font-bold transition-all ${mode === k ? 'bg-ink text-white shadow' : 'text-ink'}`}>
            {v.label}
          </button>
        ))}
      </div>
      <div className="relative mx-auto mt-6 h-[200px] w-[200px]">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="100" cy="100" r={r} fill="none" stroke="#e2e8f1" strokeWidth="10" />
          <circle cx="100" cy="100" r={r} fill="none" stroke={MODES[mode].color} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="transition-[stroke-dashoffset] duration-1000 ease-linear" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-serif text-[2.8rem] leading-none text-ink tabular-nums" role="timer" aria-live="off">
            {String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[0.75rem] font-semibold text-muted">{MODES[mode].label}</span>
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => { setDone(false); setRunning((v) => !v) }} className="inline-flex h-12 min-w-[130px] items-center justify-center gap-2 rounded-full bg-ink px-6 text-[0.85rem] font-bold text-white transition-transform hover:-translate-y-0.5">
          {running ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />} {running ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={() => switchMode(mode)} aria-label="Reset timer" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-stone text-ink hover:bg-sand">
          <RotateCcw size={18} />
        </button>
      </div>
      {done && (
        <p className="mt-4 rounded-xl bg-[#1f8f4e]/10 px-4 py-2 text-center text-[0.88rem] font-semibold text-[#1f8f4e]" role="status">
          Time’s up! Well done — take a break. 🎉
        </p>
      )}
      <p className="mt-5 text-center text-[0.85rem] text-muted">
        Focus sessions today: <strong className="text-ink">{'🍅'.repeat(Math.min(rounds, 8)) || '—'}</strong>
      </p>
    </div>
  )
}

function WordOfDay() {
  const w = useMemo(() => words[Math.floor(Date.now() / 86400000) % words.length], [])
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-3 to-ink p-6 text-white shadow-[0_25px_50px_-30px_rgb(11_31_58/0.8)] sm:p-7">
      <BookA className="absolute -right-3 -bottom-3 text-white/10" size={110} aria-hidden="true" />
      <p className="text-[0.72rem] font-bold tracking-[0.2em] text-bronze-light uppercase">📖 Word of the Day</p>
      <p className="mt-4 font-serif text-[2.2rem] leading-none">{w.w}</p>
      <p className="mt-1 text-[0.8rem] text-white/60 italic">{w.pos}</p>
      <p className="mt-4 text-[0.98rem] text-white/90">{w.m}</p>
      <p className="mt-3 text-[0.88rem] text-bronze-light italic">“{w.ex}”</p>
    </div>
  )
}

const GOALS_KEY = 'nnhs-daily-goals'
const today = () => new Date().toISOString().slice(0, 10)
function loadGoals() {
  try {
    const d = JSON.parse(localStorage.getItem(GOALS_KEY) || 'null')
    if (d && d.date === today()) return d.items
  } catch {
    /* storage unavailable */
  }
  return [
    { t: 'Revise one chapter', done: false },
    { t: 'Solve 10 maths questions', done: false },
    { t: 'Read for 20 minutes', done: false },
  ]
}

function DailyGoals() {
  const [items, setItems] = useState(loadGoals)
  const [text, setText] = useState('')
  const allDone = items.length > 0 && items.every((i) => i.done)
  const first = useRef(true)

  useEffect(() => {
    try {
      localStorage.setItem(GOALS_KEY, JSON.stringify({ date: today(), items }))
    } catch {
      /* ignore */
    }
    first.current = false
  }, [items])

  const toggle = (k) => setItems((l) => l.map((x, i) => (i === k ? { ...x, done: !x.done } : x)))
  const add = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setItems((l) => [...l, { t: text.trim().slice(0, 60), done: false }].slice(0, 8))
    setText('')
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-stone bg-white p-6 shadow-[0_25px_50px_-35px_rgb(11_31_58/0.5)] sm:p-7">
      {allDone && <Confetti pieces={90} />}
      <h3 className="flex items-center gap-2 text-[1.3rem]">
        <Target className="text-[#1f8f4e]" size={22} aria-hidden="true" /> Today’s Goals
      </h3>
      <p className="mt-1 text-[0.85rem] text-muted">Tick them off — saved on this device for today.</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-[#1f8f4e] to-[#5bc27f] transition-all duration-500" style={{ width: `${items.length ? (items.filter((i) => i.done).length / items.length) * 100 : 0}%` }} />
      </div>
      <ul className="mt-4 flex-1 space-y-2">
        {items.map((g, k) => (
          <li key={k} className="flex items-center gap-2">
            <button type="button" onClick={() => toggle(k)} aria-pressed={g.done} className={`flex min-h-[46px] flex-1 items-center gap-3 rounded-xl border px-3 text-left text-[0.92rem] transition-all ${g.done ? 'border-[#1f8f4e]/30 bg-[#1f8f4e]/10 text-muted line-through' : 'border-stone text-ink hover:border-[#1f8f4e]/50'}`}>
              {g.done ? <CheckCircle2 size={20} className="shrink-0 text-[#1f8f4e]" aria-hidden="true" /> : <Circle size={20} className="shrink-0 text-stone" aria-hidden="true" />}
              {g.t}
            </button>
            <button type="button" onClick={() => setItems((l) => l.filter((_, i) => i !== k))} aria-label={`Remove goal: ${g.t}`} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-crimson">
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>
      {allDone && <p className="mt-3 text-center font-semibold text-[#1f8f4e]">🎉 All done! Brilliant work today!</p>}
      <form onSubmit={add} className="mt-4 flex gap-2">
        <label className="sr-only" htmlFor="new-goal">
          Add a goal
        </label>
        <input id="new-goal" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add your own goal…" className="field-input h-11 py-2" maxLength={60} />
        <button type="submit" aria-label="Add goal" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">
          <Plus size={18} />
        </button>
      </form>
    </div>
  )
}

/** Study helpers: focus timer, word of the day, daily goals. */
export default function FocusTools() {
  return (
    <section id="focus" className="section scroll-mt-32 bg-sand" aria-labelledby="focus-title">
      <div className="container-x">
        <SectionHeading id="focus-title" eyebrow="04 · Focus Tools" title="Study smarter, every day" intro="A focus timer, a new word every day and a goals list that cheers you on." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <div data-reveal>
            <PomodoroTimer />
          </div>
          <div className="space-y-5" data-reveal style={{ '--reveal-delay': '90ms' }}>
            <WordOfDay />
            <div className="rounded-3xl border border-stone bg-white p-6">
              <p className="text-[0.72rem] font-bold tracking-[0.2em] text-crimson uppercase">⏱️ How Pomodoro works</p>
              <ol className="mt-3 space-y-1.5 text-[0.88rem] text-muted">
                <li>1. Study with full focus for 25 minutes.</li>
                <li>2. Take a 5-minute break — stretch, drink water.</li>
                <li>3. After 4 rounds, take a longer 15-minute break.</li>
              </ol>
            </div>
          </div>
          <div data-reveal style={{ '--reveal-delay': '180ms' }}>
            <DailyGoals />
          </div>
        </div>
      </div>
    </section>
  )
}
