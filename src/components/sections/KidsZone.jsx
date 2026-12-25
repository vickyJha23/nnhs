import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Download, Eraser, RotateCcw, Shapes as ShapesIcon, Star, Trash2 } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Confetti from '../fx/Confetti'

/* ─────────────────────────────────────────────────────────────────────────
 * Stars & levels (saved on this device only)
 * ──────────────────────────────────────────────────────────────────────── */
const STAR_KEY = 'nnhs-kids-stars'
const LEVELS = [
  { min: 0, name: 'Little Star', badge: '🌟' },
  { min: 10, name: 'Bright Spark', badge: '✨' },
  { min: 25, name: 'Super Learner', badge: '🚀' },
  { min: 50, name: 'NNHS Champion', badge: '🏆' },
]
const readStars = () => {
  try {
    return Number(localStorage.getItem(STAR_KEY) || 0)
  } catch {
    return 0
  }
}
function useStars() {
  const [stars, setStars] = useState(readStars)
  const [pop, setPop] = useState(0)
  const add = useCallback((n = 1) => {
    setStars((s) => {
      const v = s + n
      try {
        localStorage.setItem(STAR_KEY, String(v))
      } catch {
        /* storage unavailable */
      }
      return v
    })
    setPop((p) => p + 1)
  }, [])
  const level = [...LEVELS].reverse().find((l) => stars >= l.min)
  const next = LEVELS.find((l) => l.min > stars)
  return { stars, add, level, next, pop }
}

const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)
const rnd = (n) => Math.floor(Math.random() * n)

/* Small shared bits */
const Feedback = ({ fb, ok = 'Well done! 🌟', no = 'Try again! 💪' }) => (
  <p className="mt-4 min-h-[1.6rem] text-center text-[1.05rem] font-bold" aria-live="polite">
    {fb === 'ok' ? <span className="text-[#1f8f4e]">{ok}</span> : fb === 'no' ? <span className="text-crimson">{no}</span> : ''}
  </p>
)
const BigOption = ({ children, onClick, state, label }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`min-h-[64px] rounded-2xl border-[3px] px-3 text-[1.15rem] font-bold transition-all duration-200 active:scale-95 ${
      state === 'ok' ? 'border-[#1f8f4e] bg-[#1f8f4e] text-white' : state === 'no' ? 'quiz-shake border-crimson bg-crimson text-white' : 'border-stone bg-white text-ink hover:-translate-y-0.5 hover:border-saffron'
    }`}
  >
    {children}
  </button>
)

/* ─────────────────────────────────────────────────────────────────────────
 * 1. Memory Match
 * ──────────────────────────────────────────────────────────────────────── */
const PAIRS = ['🍎', '🐘', '🦋', '🌈', '⭐', '🚀', '🐢', '🌻']
function MemoryMatch({ addStars }) {
  const [hard, setHard] = useState(false)
  const fresh = useCallback((h) => shuffle([...PAIRS.slice(0, h ? 8 : 4), ...PAIRS.slice(0, h ? 8 : 4)]).map((e, i) => ({ id: i, e, open: false, done: false })), [])
  const [cards, setCards] = useState(() => fresh(false))
  const [pick, setPick] = useState([])
  const [moves, setMoves] = useState(0)
  const rewarded = useRef(false)
  const won = cards.every((c) => c.done)

  useEffect(() => {
    if (won && !rewarded.current) {
      rewarded.current = true
      addStars(hard ? 5 : 3)
    }
  }, [won, hard, addStars])

  const restart = (h = hard) => {
    setHard(h)
    setCards(fresh(h))
    setPick([])
    setMoves(0)
    rewarded.current = false
  }
  const flip = (i) => {
    if (pick.length === 2 || cards[i].open || cards[i].done) return
    setCards((cs) => cs.map((c, k) => (k === i ? { ...c, open: true } : c)))
    const p = [...pick, i]
    setPick(p)
    if (p.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = p
      setTimeout(() => {
        setCards((cs) => cs.map((c, k) => (k === a || k === b ? (cs[a].e === cs[b].e ? { ...c, done: true } : { ...c, open: false }) : c)))
        setPick([])
      }, 650)
    }
  }

  return (
    <div className="relative">
      {won && <Confetti pieces={110} />}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-sand p-1" role="tablist" aria-label="Difficulty">
          {[
            [false, 'Easy · 4 pairs'],
            [true, 'Hard · 8 pairs'],
          ].map(([h, l]) => (
            <button key={l} type="button" role="tab" aria-selected={hard === h} onClick={() => restart(h)} className={`h-10 rounded-full px-4 text-[0.82rem] font-bold ${hard === h ? 'bg-ink text-white' : 'text-ink'}`}>
              {l}
            </button>
          ))}
        </div>
        <span className="rounded-full bg-[#fff3d6] px-4 py-2 text-[0.85rem] font-bold text-ink">Moves: {moves}</span>
      </div>
      <div className={`mx-auto mt-6 grid max-w-[520px] gap-3 ${hard ? 'grid-cols-4' : 'grid-cols-4 sm:max-w-[420px]'}`}>
        {cards.map((c, i) => (
          <button key={c.id} type="button" onClick={() => flip(i)} aria-label={c.open || c.done ? `Card ${c.e}` : 'Hidden card'} className="aspect-square [perspective:600px]">
            <span className={`relative block h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${c.open || c.done ? '[transform:rotateY(180deg)]' : ''}`}>
              <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#1f5fa8] to-ink text-[1.4rem] font-bold text-white/80 shadow-md [backface-visibility:hidden]">?</span>
              <span className={`absolute inset-0 flex items-center justify-center rounded-2xl border-[3px] text-[2.1rem] [backface-visibility:hidden] [transform:rotateY(180deg)] ${c.done ? 'border-[#1f8f4e] bg-[#e9f7ef]' : 'border-sun bg-[#fff8e1]'}`}>{c.e}</span>
            </span>
          </button>
        ))}
      </div>
      {won && (
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="text-[1.15rem] font-bold text-[#1f8f4e]">🎉 Brilliant! You found every pair in {moves} moves! (+{hard ? 5 : 3} ⭐)</p>
          <button type="button" onClick={() => restart()} className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white">
            <RotateCcw size={16} aria-hidden="true" /> Play again
          </button>
        </div>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * 2. Count & Learn
 * ──────────────────────────────────────────────────────────────────────── */
const THINGS = ['🐟', '🌸', '🍌', '⚽', '🐥', '🍓', '🚗', '🎈', '🐞', '🍪']
function makeCount() {
  const n = 2 + rnd(9)
  const opts = new Set([n])
  while (opts.size < 3) opts.add(Math.max(1, n + rnd(5) - 2))
  return { n, e: THINGS[rnd(THINGS.length)], opts: shuffle([...opts]) }
}
function CountGame({ addStars }) {
  const [r, setR] = useState(makeCount)
  const [picked, setPicked] = useState(null)
  const answer = (k) => {
    if (picked !== null) return
    setPicked(k)
    if (k === r.n) addStars(1)
    setTimeout(() => {
      setPicked(null)
      if (k === r.n) setR(makeCount())
    }, 900)
  }
  return (
    <div>
      <div className="mx-auto flex min-h-[170px] max-w-[520px] flex-wrap content-center items-center justify-center gap-3 rounded-3xl bg-gradient-to-br from-[#eaf4ff] to-[#f3f6fb] p-5" aria-label={`${r.n} pictures`}>
        {Array.from({ length: r.n }).map((_, i) => (
          <span key={`${r.e}-${i}`} className="page-enter text-[2.3rem] leading-none" style={{ animationDelay: `${i * 50}ms` }} aria-hidden="true">
            {r.e}
          </span>
        ))}
      </div>
      <div className="mx-auto mt-5 grid max-w-[420px] grid-cols-3 gap-3">
        {r.opts.map((o) => (
          <BigOption key={o} onClick={() => answer(o)} state={picked === o ? (o === r.n ? 'ok' : 'no') : null}>
            <span className="font-serif text-[1.9rem]">{o}</span>
          </BigOption>
        ))}
      </div>
      <Feedback fb={picked === null ? null : picked === r.n ? 'ok' : 'no'} ok="Well done! +1 ⭐" />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * 3. ABC Cards
 * ──────────────────────────────────────────────────────────────────────── */
const ABC = [
  ['A', '🍎', 'Apple'], ['B', '⚽', 'Ball'], ['C', '🐱', 'Cat'], ['D', '🐶', 'Dog'], ['E', '🐘', 'Elephant'], ['F', '🐟', 'Fish'],
  ['G', '🍇', 'Grapes'], ['H', '🏠', 'House'], ['I', '🍦', 'Ice cream'], ['J', '🧃', 'Juice'], ['K', '🪁', 'Kite'], ['L', '🦁', 'Lion'],
  ['M', '🥭', 'Mango'], ['N', '🪺', 'Nest'], ['O', '🍊', 'Orange'], ['P', '🦜', 'Parrot'], ['Q', '👸', 'Queen'], ['R', '🌈', 'Rainbow'],
  ['S', '☀️', 'Sun'], ['T', '🐯', 'Tiger'], ['U', '☂️', 'Umbrella'], ['V', '🎻', 'Violin'], ['W', '🍉', 'Watermelon'], ['X', '🎄', 'Xmas tree'],
  ['Y', '🧶', 'Yarn'], ['Z', '🦓', 'Zebra'],
]
function AbcCards({ addStars }) {
  const [sel, setSel] = useState(0)
  const seen = useRef(new Set([0]))
  const [done, setDone] = useState(false)
  const choose = (i) => {
    setSel(i)
    seen.current.add(i)
    if (!done && seen.current.size === ABC.length) {
      setDone(true)
      addStars(5)
    }
  }
  const [L, E, W] = ABC[sel]
  return (
    <div>
      <div key={sel} className="page-enter mx-auto flex max-w-[520px] items-center justify-center gap-6 rounded-3xl bg-gradient-to-br from-[#fff8e1] to-[#ffe4c2] p-6">
        <span className="font-serif text-[5rem] leading-none text-crimson">
          {L}
          <span className="text-[3rem] text-ink/70">{L.toLowerCase()}</span>
        </span>
        <span className="text-center">
          <span className="block text-[3.8rem] leading-none" aria-hidden="true">
            {E}
          </span>
          <span className="mt-2 block font-serif text-[1.35rem] text-ink">
            {L} for {W}
          </span>
        </span>
      </div>
      <div className="mx-auto mt-4 flex max-w-[520px] items-center justify-between gap-3">
        <button type="button" onClick={() => choose((sel + ABC.length - 1) % ABC.length)} className="h-11 rounded-full border border-stone px-5 text-[0.85rem] font-bold text-ink hover:bg-sand">
          ← Back
        </button>
        <span className="text-[0.85rem] font-semibold text-muted">
          Letters explored: {seen.current.size}/26 {done && '🎉'}
        </span>
        <button type="button" onClick={() => choose((sel + 1) % ABC.length)} className="h-11 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white">
          Next →
        </button>
      </div>
      <div className="mx-auto mt-4 grid max-w-[520px] grid-cols-7 gap-1.5 sm:grid-cols-9">
        {ABC.map(([l], i) => (
          <button key={l} type="button" onClick={() => choose(i)} aria-pressed={sel === i} className={`h-11 rounded-xl text-[1rem] font-bold transition-all ${sel === i ? 'bg-crimson text-white' : seen.current.has(i) ? 'bg-[#e9f7ef] text-[#1f8f4e]' : 'bg-sand text-ink hover:bg-[#ffe9c7]'}`}>
            {l}
          </button>
        ))}
      </div>
      {done && <p className="mt-4 text-center font-bold text-[#1f8f4e]">You explored all 26 letters! +5 ⭐</p>}
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * 4. Shapes & Colours
 * ──────────────────────────────────────────────────────────────────────── */
const SHAPES = {
  Circle: <circle cx="50" cy="50" r="40" />,
  Square: <rect x="12" y="12" width="76" height="76" rx="4" />,
  Triangle: <polygon points="50,8 92,88 8,88" />,
  Star: <polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" />,
  Heart: <path d="M50 88 C20 66 6 50 6 32 C6 18 17 8 30 8 C39 8 46 13 50 20 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 88 Z" />,
  Rectangle: <rect x="6" y="26" width="88" height="48" rx="4" />,
}
const COLOURS = { Red: '#e53935', Blue: '#1e88e5', Green: '#43a047', Yellow: '#fbc02d', Orange: '#fb8c00', Purple: '#8e24aa', Pink: '#ec407a' }
function makeShape() {
  const shape = Object.keys(SHAPES)[rnd(6)]
  const colour = Object.keys(COLOURS)[rnd(7)]
  const ask = Math.random() < 0.5 ? 'shape' : 'colour'
  const pool = ask === 'shape' ? Object.keys(SHAPES) : Object.keys(COLOURS)
  const right = ask === 'shape' ? shape : colour
  return { shape, colour, ask, right, opts: shuffle([right, ...shuffle(pool.filter((x) => x !== right)).slice(0, 2)]) }
}
function ShapesColours({ addStars }) {
  const [r, setR] = useState(makeShape)
  const [picked, setPicked] = useState(null)
  const answer = (o) => {
    if (picked) return
    setPicked(o)
    if (o === r.right) addStars(1)
    setTimeout(() => {
      setPicked(null)
      if (o === r.right) setR(makeShape())
    }, 900)
  }
  return (
    <div>
      <p className="text-center font-serif text-[1.5rem] text-ink">{r.ask === 'shape' ? 'What shape is this?' : 'What colour is this?'}</p>
      <div className="mx-auto mt-4 flex h-[180px] w-[180px] items-center justify-center rounded-3xl bg-sand">
        <svg key={`${r.shape}-${r.colour}`} viewBox="0 0 100 100" className="page-enter h-[140px] w-[140px] drop-shadow-md" fill={COLOURS[r.colour]} role="img" aria-label={`A ${r.colour.toLowerCase()} ${r.shape.toLowerCase()}`}>
          {SHAPES[r.shape]}
        </svg>
      </div>
      <div className="mx-auto mt-5 grid max-w-[460px] grid-cols-3 gap-3">
        {r.opts.map((o) => (
          <BigOption key={o} onClick={() => answer(o)} state={picked === o ? (o === r.right ? 'ok' : 'no') : null}>
            {r.ask === 'colour' && <span className="mr-1.5 inline-block h-4 w-4 rounded-full align-middle" style={{ background: COLOURS[o] }} aria-hidden="true" />}
            {o}
          </BigOption>
        ))}
      </div>
      <Feedback fb={picked === null ? null : picked === r.right ? 'ok' : 'no'} ok="Correct! +1 ⭐" />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * 5. Odd One Out
 * ──────────────────────────────────────────────────────────────────────── */
const GROUPS = {
  fruits: ['🍎', '🍌', '🍇', '🍊', '🍓', '🍍', '🥭', '🍉'],
  animals: ['🐶', '🐱', '🐘', '🦁', '🐯', '🐰', '🐵', '🦒'],
  vehicles: ['🚗', '🚌', '🚲', '✈️', '🚂', '🚀', '🚜', '🛺'],
  clothes: ['👕', '👖', '👗', '🧢', '🧦', '👟', '🧣', '🧤'],
}
const SINGULAR = { fruits: 'a fruit', animals: 'an animal', vehicles: 'a vehicle', clothes: 'something we wear' }
function makeOdd() {
  const keys = Object.keys(GROUPS)
  const main = keys[rnd(keys.length)]
  const other = shuffle(keys.filter((k) => k !== main))[0]
  const odd = GROUPS[other][rnd(8)]
  return { main, other, odd, items: shuffle([...shuffle(GROUPS[main]).slice(0, 3), odd]) }
}
function OddOneOut({ addStars }) {
  const [r, setR] = useState(makeOdd)
  const [picked, setPicked] = useState(null)
  const answer = (e) => {
    if (picked) return
    setPicked(e)
    if (e === r.odd) addStars(1)
    setTimeout(() => {
      setPicked(null)
      if (e === r.odd) setR(makeOdd())
    }, 1400)
  }
  return (
    <div>
      <p className="text-center font-serif text-[1.5rem] text-ink">Which one does not belong?</p>
      <div className="mx-auto mt-5 grid max-w-[460px] grid-cols-2 gap-3 sm:grid-cols-4">
        {r.items.map((e) => (
          <BigOption key={e} onClick={() => answer(e)} label={`Option ${e}`} state={picked === e ? (e === r.odd ? 'ok' : 'no') : null}>
            <span className="text-[2.8rem] leading-[1.6]">{e}</span>
          </BigOption>
        ))}
      </div>
      <Feedback fb={picked === null ? null : picked === r.odd ? 'ok' : 'no'} ok={`Yes! ${r.odd} is ${SINGULAR[r.other]} — the others are ${r.main}. +1 ⭐`} no="Look again — three of them are alike!" />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * 6. Number Hunt — tap 1 to 10 in order
 * ──────────────────────────────────────────────────────────────────────── */
function NumberHunt({ addStars }) {
  const fresh = () => shuffle(Array.from({ length: 10 }, (_, i) => i + 1))
  const [nums, setNums] = useState(fresh)
  const [nextN, setNextN] = useState(1)
  const [wrong, setWrong] = useState(null)
  const [start, setStart] = useState(null)
  const [time, setTime] = useState(null)
  const tap = (n) => {
    if (time !== null) return
    if (n !== nextN) {
      setWrong(n)
      setTimeout(() => setWrong(null), 400)
      return
    }
    if (n === 1) setStart(Date.now())
    if (n === 10) {
      setTime(((Date.now() - (start ?? Date.now())) / 1000).toFixed(1))
      addStars(2)
    }
    setNextN(n + 1)
  }
  const restart = () => {
    setNums(fresh())
    setNextN(1)
    setStart(null)
    setTime(null)
  }
  return (
    <div className="relative">
      {time !== null && <Confetti pieces={90} />}
      <p className="text-center font-serif text-[1.5rem] text-ink">{time === null ? <>Find number <span className="text-crimson">{nextN}</span></> : `Done in ${time} seconds! 🎉 +2 ⭐`}</p>
      <div className="mx-auto mt-5 grid max-w-[460px] grid-cols-5 gap-3">
        {nums.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => tap(n)}
            disabled={n < nextN}
            className={`aspect-square rounded-2xl font-serif text-[1.7rem] font-bold transition-all duration-200 active:scale-95 ${n < nextN ? 'scale-90 bg-[#e9f7ef] text-[#1f8f4e]' : wrong === n ? 'quiz-shake bg-crimson text-white' : 'bg-gradient-to-br from-[#fff3d6] to-[#ffe0b0] text-ink shadow-sm hover:-translate-y-0.5'}`}
          >
            {n < nextN ? '✓' : n}
          </button>
        ))}
      </div>
      <div className="mt-5 text-center">
        <button type="button" onClick={restart} className="inline-flex h-11 items-center gap-2 rounded-full border border-stone px-5 text-[0.85rem] font-bold text-ink hover:bg-sand">
          <RotateCcw size={16} aria-hidden="true" /> New game
        </button>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * 7. Drawing Board
 * ──────────────────────────────────────────────────────────────────────── */
const INKS = ['#0b1f3a', '#a51f2b', '#f0901f', '#f5c400', '#1f8f4e', '#1f5fa8', '#7b3fa0', '#e8475f']
function DrawingBoard({ addStars }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const [color, setColor] = useState(INKS[1])
  const [size, setSize] = useState(6)
  const [eraser, setEraser] = useState(false)

  useEffect(() => {
    const c = canvasRef.current
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = c.getBoundingClientRect()
      c.width = width * dpr
      c.height = height * dpr
      const ctx = c.getContext('2d')
      ctx.scale(dpr, dpr)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, width, height)
    }
    fit()
  }, [])
  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }
  const down = (e) => {
    drawing.current = true
    last.current = pos(e)
    canvasRef.current.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (!drawing.current) return
    const ctx = canvasRef.current.getContext('2d')
    const p = pos(e)
    ctx.strokeStyle = eraser ? '#ffffff' : color
    ctx.lineWidth = eraser ? size * 3 : size
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(...last.current)
    ctx.lineTo(...p)
    ctx.stroke()
    last.current = p
  }
  const up = () => (drawing.current = false)
  const clear = () => {
    const c = canvasRef.current
    const { width, height } = c.getBoundingClientRect()
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
  }
  const save = () => {
    const a = document.createElement('a')
    a.download = 'my-nnhs-drawing.png'
    a.href = canvasRef.current.toDataURL('image/png')
    a.click()
    addStars(1)
  }
  return (
    <div>
      <canvas
        ref={canvasRef}
        className="mx-auto block h-[300px] w-full max-w-[640px] cursor-crosshair touch-none rounded-3xl border-[3px] border-dashed border-stone bg-white sm:h-[340px]"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        aria-label="Drawing canvas"
        role="img"
      />
      <div className="mx-auto mt-4 flex max-w-[640px] flex-wrap items-center justify-center gap-2">
        {INKS.map((c) => (
          <button key={c} type="button" onClick={() => { setColor(c); setEraser(false) }} aria-label={`Colour ${c}`} aria-pressed={color === c && !eraser} className={`h-10 w-10 rounded-full border-[3px] transition-transform ${color === c && !eraser ? 'scale-110 border-ink' : 'border-white shadow'}`} style={{ background: c }} />
        ))}
        <span className="mx-1 h-7 w-px bg-stone" aria-hidden="true" />
        {[4, 8, 14].map((s) => (
          <button key={s} type="button" onClick={() => setSize(s)} aria-label={`Brush size ${s}`} aria-pressed={size === s} className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${size === s ? 'bg-ink text-white' : 'bg-sand text-ink'}`}>
            <span className="rounded-full bg-current" style={{ width: s / 1.4 + 2, height: s / 1.4 + 2 }} />
          </button>
        ))}
        <button type="button" onClick={() => setEraser((v) => !v)} aria-pressed={eraser} aria-label="Eraser" className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${eraser ? 'bg-ink text-white' : 'bg-sand text-ink'}`}>
          <Eraser size={17} />
        </button>
        <button type="button" onClick={clear} aria-label="Clear drawing" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sand text-ink">
          <Trash2 size={17} />
        </button>
        <button type="button" onClick={save} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-[0.82rem] font-bold text-white">
          <Download size={15} aria-hidden="true" /> Save (+1 ⭐)
        </button>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * Game menu
 * ──────────────────────────────────────────────────────────────────────── */
const GAMES = [
  { id: 'memory', name: 'Memory Match', emoji: '🧩', age: 'All ages', tip: 'Flip two cards at a time. Can you remember where the pairs are?', bg: 'from-[#5b8def] to-[#3a63c9]', C: MemoryMatch },
  { id: 'count', name: 'Count & Learn', emoji: '🔢', age: 'Nursery – KG', tip: 'Count the pictures slowly, one by one, then tap the right number.', bg: 'from-[#ffb347] to-[#f0861f]', C: CountGame },
  { id: 'abc', name: 'ABC Cards', emoji: '🔤', age: 'Nursery – KG', tip: 'Tap a letter or press Next. Say each word out loud with me!', bg: 'from-[#ff6b8b] to-[#e0436a]', C: AbcCards },
  { id: 'shapes', name: 'Shapes & Colours', emoji: '🔺', age: 'Nursery – Class 1', tip: 'Look carefully — am I asking about the shape or the colour?', bg: 'from-[#9b6bff] to-[#7445d8]', C: ShapesColours },
  { id: 'odd', name: 'Odd One Out', emoji: '🤔', age: 'Classes 1 – 4', tip: 'Three pictures belong together. Find the one that is different!', bg: 'from-[#2bb3a3] to-[#178a7f]', C: OddOneOut },
  { id: 'hunt', name: 'Number Hunt', emoji: '🔍', age: 'KG – Class 2', tip: 'Tap the numbers in order, from 1 to 10, as fast as you can!', bg: 'from-[#f5c400] to-[#e0a800]', C: NumberHunt },
  { id: 'draw', name: 'Drawing Board', emoji: '🎨', age: 'All ages', tip: 'Draw anything you like — your family, your school or a dream!', bg: 'from-[#43c06b] to-[#1f8f4e]', C: DrawingBoard },
]

/** Kids Zone — organised game menu, friendly guide, stars & levels. No sounds, no sign-ups. */
export default function KidsZone() {
  const [active, setActive] = useState('memory')
  const { stars, add, level, next, pop } = useStars()
  const game = GAMES.find((g) => g.id === active)
  const Game = game.C
  const panelRef = useRef(null)
  const habit = useMemo(() => ['Wash your hands before you eat 🧼', 'Drink water and stay happy 💧', 'Say “please” and “thank you” 😊', 'Read a story before bed 📚', 'Share and take turns with friends 🤝', 'Keep your school bag neat 🎒', 'Help someone today 💛'][new Date().getDay()], [])
  const pct = next ? Math.round(((stars - level.min) / (next.min - level.min)) * 100) : 100

  const open = (id) => {
    setActive(id)
    if (window.innerWidth < 1024) setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }
  const goNext = () => open(GAMES[(GAMES.findIndex((g) => g.id === active) + 1) % GAMES.length].id)

  return (
    <section id="kids" className="section scroll-mt-32 bg-[linear-gradient(180deg,#fff8ec_0%,#fffdf8_60%,#ffffff_100%)]" aria-labelledby="kids-title">
      <div className="container-x">
        {/* Header: title + stars panel */}
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_400px]">
          <SectionHeading id="kids-title" eyebrow="06 · Kids Zone · Nursery to Class 4" title="Play, learn and shine ✨" intro="Seven gentle learning games for our youngest learners. Earn stars in every game and level up!" />
          <div className="rounded-3xl border border-sun/50 bg-white p-5 shadow-[0_20px_40px_-30px_rgb(240_140_30/0.7)]" data-reveal>
            <div className="flex items-center gap-4">
              <span key={pop} className="page-enter inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffd54f] to-[#f5a623] text-[1.8rem] shadow" aria-hidden="true">
                {level.badge}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.72rem] font-bold tracking-[0.18em] text-bronze-deep uppercase">My Stars</p>
                <p className="flex items-center gap-1.5 font-serif text-[1.5rem] leading-tight text-ink">
                  <Star size={20} className="fill-sun text-sun" aria-hidden="true" /> {stars} <span className="text-[1rem] text-muted">· {level.name}</span>
                </p>
              </div>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-sand" aria-hidden="true">
              <div className="h-full rounded-full bg-gradient-to-r from-[#ffd54f] to-[#f5a623] transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-[0.8rem] text-muted">{next ? `${next.min - stars} more ⭐ to become ${next.badge} ${next.name}` : 'You are an NNHS Champion! 🏆'}</p>
          </div>
        </div>

        {/* Good habit strip */}
        <p className="mt-8 flex items-center gap-3 rounded-2xl bg-[#fff3d6] px-5 py-3 text-[0.95rem] text-ink" data-reveal>
          <span className="text-[1.3rem]" aria-hidden="true">
            🌱
          </span>
          <span>
            <strong>Good habit of the day:</strong> {habit}
          </span>
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Game menu — min-w-0 keeps the horizontal scroller from widening the page on mobile */}
          <nav aria-label="Choose a game" className="min-w-0">
            <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
              {GAMES.map((g) => (
                <li key={g.id} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => open(g.id)}
                    aria-current={active === g.id ? 'true' : undefined}
                    className={`group flex w-[150px] items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-all duration-300 lg:w-full ${active === g.id ? 'border-ink bg-white shadow-[0_14px_30px_-18px_rgb(11_31_58/0.6)]' : 'border-transparent bg-white/70 hover:border-stone hover:bg-white'}`}
                  >
                    <span className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-[1.5rem] shadow-sm transition-transform duration-300 group-hover:scale-105 ${g.bg}`} aria-hidden="true">
                      {g.emoji}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.9rem] leading-tight font-bold text-ink">{g.name}</span>
                      <span className="mt-0.5 block text-[0.72rem] text-muted">{g.age}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Active game */}
          <div ref={panelRef} className="min-w-0 scroll-mt-40 overflow-hidden rounded-[1.75rem] border border-stone bg-white shadow-[0_30px_60px_-40px_rgb(11_31_58/0.5)]">
            <div className={`flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r px-6 py-4 text-white ${game.bg}`}>
              <h3 className="flex items-center gap-3 font-serif text-[1.5rem] text-white">
                <span aria-hidden="true">{game.emoji}</span> {game.name}
              </h3>
              <span className="rounded-full bg-white/25 px-3 py-1 text-[0.75rem] font-bold">{game.age}</span>
            </div>
            {/* Guide */}
            <div className="flex items-start gap-3 border-b border-stone bg-[#fffaf0] px-6 py-4">
              <span className="text-[2rem] leading-none" aria-hidden="true">
                🦉
              </span>
              <p className="relative rounded-2xl rounded-tl-none bg-white px-4 py-2.5 text-[0.95rem] text-ink shadow-sm">
                <strong className="text-bronze-deep">Ollie says:</strong> {game.tip}
              </p>
            </div>
            <div key={active} className="page-enter px-5 py-7 sm:px-8">
              <Game addStars={add} />
            </div>
            <div className="flex justify-end border-t border-stone px-6 py-4">
              <button type="button" onClick={goNext} className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white transition-transform hover:-translate-y-0.5">
                Next game <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-[0.82rem] text-muted">
          <ShapesIcon size={16} className="shrink-0" aria-hidden="true" /> For parents: these games run entirely in the browser, have no sounds or ads, and collect no personal information. Stars are saved only on this device.
        </p>
      </div>
    </section>
  )
}
