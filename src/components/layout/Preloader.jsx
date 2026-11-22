import { useEffect, useState } from 'react'
import { Crest } from '../ui/Logo'
import TileBar from '../ui/TileBar'

/** Brief branded intro on the first page view of a visit (max ~1.3 s). */
export default function Preloader() {
  const [state, setState] = useState(() => {
    try {
      return sessionStorage.getItem('nnhs-loaded') ? 'gone' : 'show'
    } catch {
      return 'gone'
    }
  })

  useEffect(() => {
    if (state !== 'show') return
    try {
      sessionStorage.setItem('nnhs-loaded', '1')
    } catch {
      /* ignore */
    }
    const t1 = setTimeout(() => setState('hide'), 1100)
    const t2 = setTimeout(() => setState('gone'), 1750)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [state])

  if (state === 'gone') return null
  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-crest-pattern ${state === 'hide' ? 'preloader-done' : ''}`} role="presentation">
      <Crest width={110} priority className="animate-crest-in drop-shadow-[0_20px_30px_rgb(0_0_0/0.5)]" />
      <p className="animate-fade-in mt-6 font-serif text-[1.2rem] text-white [animation-delay:250ms]">New National High School</p>
      <div className="mt-5 h-px w-40 overflow-hidden bg-white/15">
        <div className="animate-bar-fill h-full bg-bronze-light" style={{ '--dur': '1s' }} />
      </div>
      <TileBar size="sm" className="mt-5 opacity-80" />
    </div>
  )
}
