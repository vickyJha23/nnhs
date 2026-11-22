import { Link } from 'react-router-dom'
import logoSm from '../../assets/brand/nnhs-logo-sm.webp'
import logoLg from '../../assets/brand/nnhs-logo.webp'
import { school } from '../../data/schoolData'

/**
 * The crest is used exactly as supplied — never recoloured, cropped or
 * re-proportioned. Width is set; height follows the original aspect ratio
 * (1074 × 1198).
 */
const LOGO_RATIO = 1198 / 1074

export function Crest({ width = 120, className = '', priority = false }) {
  return (
    <img
      src={width > 160 ? logoLg : logoSm}
      width={width}
      height={Math.round(width * LOGO_RATIO)}
      alt={`${school.name} crest`}
      className={`h-auto select-none ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  )
}

export default function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label={`${school.name} — Home`}>
      <Crest width={compact ? 44 : 52} priority className="drop-shadow-[0_4px_10px_rgb(0_0_0/0.25)] transition-transform duration-300 group-hover:scale-[1.03]" />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[0.98rem] font-semibold tracking-tight whitespace-nowrap sm:text-[1.12rem] ${light ? 'text-white' : 'text-ink'}`}>
          New National High School
        </span>
        <span className={`mt-1.5 text-[0.58rem] font-bold tracking-[0.18em] whitespace-nowrap uppercase sm:text-[0.62rem] ${light ? 'text-bronze-light' : 'text-bronze-deep'}`}>
          Boisar (W) · Estd. {school.established}
        </span>
      </span>
    </Link>
  )
}
