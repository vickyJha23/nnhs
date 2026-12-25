import { useState } from 'react'
import { Play } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import Tilt3D from '../fx/Tilt3D'

/** Pass `ratioClass` (e.g. 'aspect-[4/3] lg:aspect-[16/9]') for responsive proportions. */
export default function FacilityCard({ facility, index, ratio = '4/3', ratioClass, large = false }) {
  const [playing, setPlaying] = useState(false)
  return (
    <Tilt3D max={5} scale={1.01} className="h-full rounded-2xl" data-reveal style={{ '--reveal-delay': `${(index % 3) * 80}ms` }}>
    <article className="group relative h-full overflow-hidden rounded-2xl bg-ink">
      <div className={`relative h-full transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04] ${ratioClass ?? ''}`}>
        {ratioClass ? (
          <SmartImage image={facility.image} fill tone="dark" placeholderAlign="top" />
        ) : (
          <SmartImage image={facility.image} ratio={ratio} tone="dark" className="h-full" placeholderAlign="top" />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <span className="text-[0.68rem] font-bold tracking-[0.2em] text-bronze-light">{String(index + 1).padStart(2, '0')}</span>
        <h3 className={`mt-2 text-white ${large ? 'text-[1.9rem]' : 'text-[1.4rem]'}`}>{facility.title}</h3>
        <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-white/75">{facility.text}</p>
      </div>
      {facility.video && !playing && (
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 flex items-center justify-center" aria-label={`Play video: ${facility.title}`}>
          <span className="mb-16 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-crimson shadow-2xl transition-transform duration-500 group-hover:scale-110">
            <Play size={24} fill="currentColor" className="ml-1" aria-hidden="true" />
          </span>
        </button>
      )}
      {playing && <video className="absolute inset-0 h-full w-full bg-ink object-contain" src={facility.video} controls autoPlay playsInline />}
    </article>
    </Tilt3D>
  )
}
