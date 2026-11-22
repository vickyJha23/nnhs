import { useState } from 'react'
import { Play } from 'lucide-react'
import { school } from '../../data/schoolData'
import { media } from '../../data/media'

/**
 * Lightweight YouTube embed: shows the thumbnail and only loads the heavy
 * YouTube player after the visitor clicks play (keeps the page fast).
 */
export default function VideoFeature({ videoId = school.featuredVideoId, title = `${school.name} — on video`, className = '', poster = media.videoPoster }) {
  const [playing, setPlaying] = useState(false)
  if (!videoId) return null

  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl bg-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] ${className}`} data-reveal="image">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
          <img
            src={poster?.src || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            srcSet={poster?.srcSet}
            sizes="(min-width:1024px) 55vw, 100vw"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/70 to-ink/10" aria-hidden="true" />
          <span className="pulse-ring absolute top-1/2 left-1/2 isolate inline-flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-crimson shadow-2xl transition-transform duration-500 group-hover:scale-110 before:!bg-white/60">
            <Play size={28} fill="currentColor" className="ml-1" aria-hidden="true" />
          </span>
          <span className="absolute bottom-5 left-6 text-left text-[0.75rem] font-bold tracking-[0.2em] text-white uppercase">Watch · NNHS on YouTube</span>
        </button>
      )}
    </div>
  )
}
