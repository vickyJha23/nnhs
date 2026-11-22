import { Atom, BookOpen, Calculator, Globe2, Music2, Palette, Pencil, Rocket, Star } from 'lucide-react'

const ITEMS = [
  { Icon: Star, c: '#f5b400', l: '4%', t: '12%', s: 34, d: '0s' },
  { Icon: Pencil, c: '#a51f2b', l: '90%', t: '8%', s: 38, d: '1s' },
  { Icon: Rocket, c: '#1f5fa8', l: '82%', t: '72%', s: 42, d: '2s' },
  { Icon: Atom, c: '#178a83', l: '8%', t: '78%', s: 40, d: '0.5s' },
  { Icon: Music2, c: '#7b3fa0', l: '48%', t: '4%', s: 30, d: '1.5s' },
  { Icon: Palette, c: '#f0901f', l: '64%', t: '88%', s: 34, d: '2.5s' },
  { Icon: BookOpen, c: '#c29437', l: '26%', t: '90%', s: 32, d: '3s' },
  { Icon: Globe2, c: '#1f8f4e', l: '95%', t: '42%', s: 32, d: '0.8s' },
  { Icon: Calculator, c: '#0b1f3a', l: '1%', t: '45%', s: 30, d: '1.8s' },
]

/** Playful floating school doodles for kid-friendly sections (decorative only). */
export default function Doodles({ opacity = 0.22, className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {ITEMS.map(({ Icon, c, l, t, s, d }, i) => (
        <span key={i} className="doodle absolute" style={{ left: l, top: t, animationDelay: d, opacity }}>
          <Icon size={s} color={c} strokeWidth={1.8} />
        </span>
      ))}
    </div>
  )
}
