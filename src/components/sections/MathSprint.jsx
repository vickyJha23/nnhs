import { useEffect, useRef, useState } from 'react'
import { Play, RotateCcw, Zap } from 'lucide-react'
import Confetti from '../fx/Confetti'

const KEY = 'nnhs-math-sprint-best'
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
function makeQ() {
  const op = ['+', '−', '×'][rnd(0, 2)]
  let a = rnd(2, 20)
  let b = rnd(2, 12)
  if (op === '−' && b > a) [a, b] = [b, a]
  const ans = op === '+' ? a + b : op === '−' ? a - b : a * b
  return { text: `${a} ${op} ${b}`, ans }
}
const readBest = () => {
  try {
    return Number(localStorage.getItem(KEY) || 0)
  } catch {
    return 0
  }
}

/** 60-second mental-maths challenge with a best score saved on the device. */
export default function MathSprint() {
  const [state, setState] = useState('idle') // idle | play | over
  const [q, setQ] = useState(makeQ)
  const [val, setVal] = useState('')
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(60)
  const [best, setBest] = useState(readBest)
  const [flash, setFlash] = useState(null)
  const input = useRef(null)

  useEffect(() => {
    if (state !== 'play') return
    const t = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [state])

  useEffect(() => {
    if (state === 'play' && left <= 0) {
      setState('over')
      if (score > best) {
        setBest(score)
        try {
          localStorage.setItem(KEY, String(score))
        } catch {
          /* ignore */
        }
      }
    }
  }, [left, state, score, best])

  const start = () => {
    setScore(0)
    setLeft(60)
    setQ(makeQ())
    setVal('')
    setState('play')
    setTimeout(() => input.current?.focus(), 50)
  }
  const submit = (e) => {
    e.preventDefault()
    if (val === '') return
    const ok = Number(val) === q.ans
    setFlash(ok ? 'ok' : 'no')
    if (ok) setScore((s) => s + 1)
    setQ(makeQ())
    setVal('')
    setTimeout(() => setFlash(null), 350)
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#1f5fa8] to-ink p-6 text-white shadow-[0_30px_60px_-30px_rgb(11_31_58/0.8)] sm:p-8">
      {state === 'over' && score >= best && score > 0 && <Confetti pieces={110} />}
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.2em] text-sun uppercase">
          <Zap size={16} aria-hidden="true" /> Math Sprint
        </p>
        <p className="text-[0.8rem] text-white/70">
          Best: <strong className="text-white">{best}</strong>
        </p>
      </div>

      {state === 'idle' && (
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <p className="font-serif text-[1.8rem] leading-tight">How many can you solve in 60 seconds?</p>
          <p className="mt-2 text-white/70">Addition, subtraction and multiplication.</p>
          <button type="button" onClick={start} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-sun px-7 font-bold text-ink transition-transform hover:-translate-y-0.5">
            <Play size={18} aria-hidden="true" /> Start
          </button>
        </div>
      )}

      {state === 'play' && (
        <div className="flex flex-1 flex-col py-4">
          <div className="flex items-center justify-between text-[0.85rem]">
            <span>
              Score: <strong className="text-[1.2rem]">{score}</strong>
            </span>
            <span className={`rounded-full px-3 py-1 font-bold tabular-nums ${left <= 10 ? 'bg-crimson' : 'bg-white/15'}`}>⏱ {left}s</span>
          </div>
          <div className={`mt-6 rounded-2xl py-6 text-center transition-colors duration-300 ${flash === 'ok' ? 'bg-[#1f8f4e]/60' : flash === 'no' ? 'bg-crimson/60' : 'bg-white/10'}`}>
            <p className="font-serif text-[2.8rem] leading-none tabular-nums" aria-live="polite">
              {q.text} = ?
            </p>
          </div>
          <form onSubmit={submit} className="mt-5 flex gap-2">
            <label htmlFor="sprint-answer" className="sr-only">
              Your answer
            </label>
            <input
              ref={input}
              id="sprint-answer"
              inputMode="numeric"
              pattern="-?[0-9]*"
              autoComplete="off"
              value={val}
              onChange={(e) => setVal(e.target.value.replace(/[^0-9-]/g, ''))}
              className="h-14 w-full rounded-2xl border-2 border-white/20 bg-white/10 px-4 text-center text-[1.6rem] font-bold text-white outline-none placeholder:text-white/40 focus:border-sun"
              placeholder="Answer"
            />
            <button type="submit" className="h-14 shrink-0 rounded-2xl bg-sun px-6 font-bold text-ink">
              Go
            </button>
          </form>
        </div>
      )}

      {state === 'over' && (
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <p className="text-[3rem]" aria-hidden="true">
            {score >= best && score > 0 ? '🏆' : '⭐'}
          </p>
          <p className="font-serif text-[1.9rem]">You solved {score}!</p>
          <p className="mt-1 text-white/70">{score >= best && score > 0 ? 'New best score! Amazing! 🎉' : `Your best is ${best}. Try to beat it!`}</p>
          <button type="button" onClick={start} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-sun px-7 font-bold text-ink transition-transform hover:-translate-y-0.5">
            <RotateCcw size={18} aria-hidden="true" /> Play again
          </button>
        </div>
      )}
    </div>
  )
}
