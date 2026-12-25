import { useMemo, useState } from 'react'
import { Check, Quote, RotateCcw, Sparkles, Star, Trophy, X } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Doodles from '../fx/Doodles'
import Confetti from '../fx/Confetti'
import Tilt3D from '../fx/Tilt3D'
import MathSprint from './MathSprint'
import { facts, quiz, thoughts } from '../../data/funZoneData'

const polaroids = [
  { src: '/images/school/red-day-1.webp', cap: 'Red Day fun! 🍅', rot: '-6deg' },
  { src: '/images/school/fancy-dress.webp', cap: 'Fancy dress 🌺', rot: '4deg', tall: true },
  { src: '/images/school/red-day-2.webp', cap: 'Our little stars ⭐', rot: '-2deg' },
]

function ThoughtOfDay() {
  const t = useMemo(() => thoughts[Math.floor(Date.now() / 86400000) % thoughts.length], [])
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#ffb627] via-[#f0901f] to-[#e2552c] p-7 text-white shadow-[0_30px_60px_-30px_rgb(240_120_30/0.8)]">
      <Sparkles className="absolute top-5 right-5 text-white/50" size={28} aria-hidden="true" />
      <p className="text-[0.7rem] font-bold tracking-[0.22em] uppercase">💡 Thought of the Day</p>
      <Quote className="mt-4 text-white/40" size={34} aria-hidden="true" />
      <p className="mt-2 font-serif text-[1.35rem] leading-snug">{t.q}</p>
      <p className="mt-4 text-[0.85rem] font-semibold text-white/90">— {t.a}</p>
    </div>
  )
}

function QuizGame() {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const item = quiz[i]

  const choose = (k) => {
    if (picked !== null) return
    setPicked(k)
    if (k === item.answer) setScore((s) => s + 1)
    setTimeout(() => {
      if (i + 1 < quiz.length) {
        setI(i + 1)
        setPicked(null)
      } else setDone(true)
    }, 1100)
  }
  const restart = () => {
    setI(0)
    setPicked(null)
    setScore(0)
    setDone(false)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white p-6 shadow-[0_30px_70px_-35px_rgb(11_31_58/0.6)] sm:p-8">
      {done && score >= 3 && <Confetti pieces={120} />}
      <div className="flex items-center justify-between">
        <p className="text-[0.7rem] font-bold tracking-[0.22em] text-crimson uppercase">🧠 Quick Quiz</p>
        <p className="flex gap-0.5" aria-label={`Score ${score} of ${quiz.length}`}>
          {quiz.map((_, k) => (
            <Star key={k} size={18} className={k < score ? 'fill-sun text-sun' : 'text-stone'} aria-hidden="true" />
          ))}
        </p>
      </div>

      {!done ? (
        <div key={i} className="page-enter">
          <p className="mt-5 text-[0.75rem] font-semibold text-muted">
            Question {i + 1} of {quiz.length}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
            <div className="h-full rounded-full bg-gradient-to-r from-crimson via-saffron to-sun transition-all duration-500" style={{ width: `${(i / quiz.length) * 100}%` }} />
          </div>
          <h3 className="mt-5 font-serif text-[1.35rem] leading-snug text-ink">{item.q}</h3>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {item.options.map((o, k) => {
              const correct = picked !== null && k === item.answer
              const wrong = picked === k && k !== item.answer
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => choose(k)}
                  disabled={picked !== null}
                  className={`flex min-h-[52px] items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left text-[0.95rem] font-semibold transition-all duration-300 ${
                    correct
                      ? 'scale-[1.02] border-[#1f8f4e] bg-[#1f8f4e] text-white'
                      : wrong
                        ? 'quiz-shake border-crimson bg-crimson text-white'
                        : 'border-stone bg-sand/60 text-ink hover:-translate-y-0.5 hover:border-saffron hover:bg-white'
                  }`}
                >
                  {o}
                  {correct && <Check size={18} aria-hidden="true" />}
                  {wrong && <X size={18} aria-hidden="true" />}
                </button>
              )
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {picked === null ? '' : picked === item.answer ? 'Correct!' : `Not quite. The answer is ${item.options[item.answer]}.`}
          </p>
        </div>
      ) : (
        <div className="page-enter py-6 text-center">
          <Trophy size={56} className="mx-auto text-sun drop-shadow" aria-hidden="true" />
          <p className="mt-4 font-serif text-[1.8rem] text-ink">
            You scored {score} / {quiz.length}!
          </p>
          <p className="mt-1 text-muted">{score === quiz.length ? 'Superstar! 🌟 Perfect score!' : score >= 3 ? 'Great job! Keep learning! 🎉' : 'Good try! Every attempt makes you smarter. 💪'}</p>
          <button type="button" onClick={restart} className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.8rem] font-bold tracking-[0.08em] text-white uppercase transition-transform hover:-translate-y-0.5">
            <RotateCcw size={16} aria-hidden="true" /> Play again
          </button>
        </div>
      )}
    </div>
  )
}

function FlipCard({ f, i }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      className="group h-56 w-full [perspective:1000px]"
      aria-label={`${f.front} — tap to ${flipped ? 'see question' : 'reveal answer'}`}
      aria-pressed={flipped}
    >
      <span className={`relative block h-full w-full rounded-3xl transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
        <span
          className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl p-6 text-center text-white shadow-xl [backface-visibility:hidden] ${['bg-[#1f5fa8]', 'bg-[#7b3fa0]', 'bg-[#178a83]', 'bg-crimson'][i % 4]}`}
        >
          <span className="text-[2.6rem]" aria-hidden="true">
            {f.emoji}
          </span>
          <span className="mt-3 font-serif text-[1.15rem] leading-snug">{f.front}</span>
          <span className="mt-3 text-[0.68rem] font-bold tracking-[0.2em] text-white/70 uppercase">Tap / hover to flip</span>
        </span>
        <span className="absolute inset-0 flex items-center justify-center rounded-3xl border-4 border-sun bg-white p-6 text-center text-[0.95rem] leading-relaxed font-semibold text-ink shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {f.back}
        </span>
      </span>
    </button>
  )
}

/** Kid- & student-friendly zone: thought of the day, quiz game, flip-card facts, real NNHS kids polaroids. */
export default function FunZone() {
  return (
    <section className="section relative overflow-hidden bg-[linear-gradient(180deg,#fff8ea_0%,#f3f6fb_100%)]" aria-labelledby="fun-title">
      <Doodles />
      <div className="container-x relative">
        <SectionHeading
          id="fun-title"
          align="center"
          eyebrow="05 · Play Zone · Classes 5 to 10"
          title={
            <>
              Challenge your <span className="text-crimson italic">mind</span>
            </>
          }
          intro="A daily thought, a general-knowledge quiz, a 60-second maths sprint and fascinating facts — learning that feels like play."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6" data-reveal="left">
            <ThoughtOfDay />
            {/* Polaroids of real NNHS kids */}
            <div className="relative flex items-end justify-center gap-3 pt-4 sm:gap-5">
              {polaroids.map((p) => (
                <figure
                  key={p.src}
                  className="w-[31%] max-w-[170px] rounded-lg bg-white p-2 pb-3 shadow-[0_18px_35px_-18px_rgb(0_0_0/0.45)] transition-transform duration-500 hover:z-10 hover:scale-110 hover:rotate-0"
                  style={{ transform: `rotate(${p.rot})` }}
                >
                  <img src={p.src} alt={p.cap} loading="lazy" decoding="async" className={`w-full rounded object-cover ${p.tall ? 'aspect-[3/4]' : 'aspect-square'}`} />
                  <figcaption className="mt-2 text-center font-serif text-[0.78rem] text-ink italic">{p.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6" data-reveal="right">
            <Tilt3D max={4} scale={1.005} className="rounded-3xl">
              <QuizGame />
            </Tilt3D>
            <MathSprint />
          </div>
        </div>

        <h3 className="mt-16 text-center font-serif text-[1.8rem] text-ink" data-reveal>
          🤔 Did you know?
        </h3>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.front} data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
              <FlipCard f={f} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
