/**
 * Consistent section heading: eyebrow → serif title → optional intro.
 * `as` lets a page choose h1/h2/h3 for a correct document outline.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  as: Tag = 'h2',
  className = '',
  id,
}) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`} data-reveal>
      {eyebrow && <p className={`eyebrow ${light ? 'eyebrow-light' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <Tag
        id={id}
        className={`mt-4 text-[2rem] leading-[1.12] font-semibold sm:text-[2.5rem] lg:text-[2.85rem] ${light ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </Tag>
      {intro && <p className={`mt-5 text-[1.05rem] leading-relaxed ${light ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
    </div>
  )
}
