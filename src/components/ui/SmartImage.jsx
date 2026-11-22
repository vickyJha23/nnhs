import { Camera } from 'lucide-react'

/**
 * SmartImage — every photo on the site renders through this.
 *  • Real photo: lazy-loaded, decoded async, object-fit cover, never stretched.
 *  • No photo yet: a calm branded panel naming the photo that belongs here,
 *    so the layout is final and the admin knows exactly what to supply.
 *
 * `ratio` is a CSS aspect-ratio string ("4/3", "3/4", "16/9"). Pass
 * `fill` to stretch to the parent instead (parent must be positioned).
 */
export default function SmartImage({
  image = {},
  ratio = '4/3',
  fill = false,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className = '',
  imgClassName = '',
  tone = 'light',
  placeholderAlign = 'center',
}) {
  const { src, srcSet, alt = '', label } = image
  const box = fill ? 'absolute inset-0' : 'relative w-full'
  const style = fill ? undefined : { aspectRatio: ratio }

  if (src) {
    return (
      <div className={`${box} overflow-hidden bg-sand ${className}`} style={style}>
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    )
  }

  const dark = tone === 'dark'
  return (
    <div
      className={`${box} overflow-hidden ${dark ? 'bg-ink-2 text-white/55' : 'bg-sand text-bronze-deep/70'} ${className}`}
      style={style}
      role="img"
      aria-label={alt || label || 'Photograph coming soon'}
    >
      {/* Diagonal hairline pattern + crest glow */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: dark
            ? 'repeating-linear-gradient(135deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 14px), radial-gradient(ellipse at 70% 20%, rgb(226 180 99 / 0.18), transparent 60%)'
            : 'repeating-linear-gradient(135deg, rgb(133 84 23 / 0.06) 0 1px, transparent 1px 14px), radial-gradient(ellipse at 70% 20%, rgb(226 180 99 / 0.28), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className={`absolute inset-0 flex flex-col items-center gap-2 p-4 text-center ${placeholderAlign === 'top' ? 'justify-start pt-[14%]' : 'justify-center'}`} aria-hidden="true">
        <Camera size={22} strokeWidth={1.5} />
        {label && <span className="max-w-[16rem] text-[0.7rem] leading-snug font-semibold tracking-[0.12em] uppercase">{label}</span>}
      </div>
    </div>
  )
}
