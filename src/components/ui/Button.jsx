import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-crimson text-white shadow-[0_10px_24px_-12px_rgb(173_34_41/0.7)] hover:bg-crimson-deep hover:shadow-[0_14px_28px_-12px_rgb(173_34_41/0.8)]',
  dark: 'bg-ink text-white hover:bg-ink-3',
  bronze: 'bg-bronze-light text-ink hover:bg-[#ecc57e]',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/35 text-white hover:border-white hover:bg-white hover:text-ink',
  whatsapp: 'bg-[#1f8f4e] text-white hover:bg-[#187a42]',
  ghost: 'text-ink hover:text-crimson px-0!',
}

const SIZES = {
  sm: 'h-10 px-4 text-[0.8rem]',
  md: 'h-12 px-6 text-[0.85rem]',
  lg: 'h-14 px-8 text-[0.9rem]',
}

/**
 * CTAButton — renders a router <Link> for internal paths, <a> for external
 * hrefs (tel:, wa.me, …) and <button> otherwise.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  children,
  external,
  ...rest
}) {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-full font-bold tracking-[0.06em] uppercase whitespace-nowrap transition-all duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  const content = (
    <>
      {Icon && <Icon size={18} aria-hidden="true" className="shrink-0" />}
      <span>{children}</span>
      {IconRight && (
        <IconRight size={18} aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    const isExternal = external ?? /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  )
}
