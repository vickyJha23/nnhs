/**
 * The crest's four NNHS tiles — crimson, sun, saffron, ivory — used as the
 * site's signature divider.
 */
export default function TileBar({ className = '', size = 'md' }) {
  const h = size === 'sm' ? 'h-1' : size === 'lg' ? 'h-2' : 'h-1.5'
  const w = size === 'sm' ? 'w-5' : size === 'lg' ? 'w-12' : 'w-8'
  return (
    <span className={`inline-flex overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <span className={`${h} ${w} bg-crimson`} />
      <span className={`${h} ${w} bg-sun`} />
      <span className={`${h} ${w} bg-saffron`} />
      <span className={`${h} ${w} bg-white ring-1 ring-black/5 ring-inset`} />
    </span>
  )
}
