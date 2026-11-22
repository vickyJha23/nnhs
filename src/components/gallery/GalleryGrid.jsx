import { lazy, Suspense, useMemo, useState } from 'react'
import { Expand } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import { galleryCategories } from '../../data/galleryData'

const Lightbox = lazy(() => import('./Lightbox'))

/**
 * Masonry gallery with category filter + lightbox.
 * Each tile keeps the photo's true aspect ratio (from w/h) — no distortion.
 */
export default function GalleryGrid({ items, showFilters = true, limit }) {
  const [category, setCategory] = useState('All')
  const [open, setOpen] = useState(null)

  const categories = useMemo(
    () => galleryCategories.filter((c) => c === 'All' || items.some((i) => i.category === c)),
    [items],
  )
  const filtered = useMemo(() => {
    const list = category === 'All' ? items : items.filter((i) => i.category === category)
    return limit ? list.slice(0, limit) : list
  }, [items, category, limit])

  return (
    <div>
      {showFilters && (
        <div className="no-scrollbar -mx-4 mb-10 overflow-x-auto px-4" role="toolbar" aria-label="Filter photos by category">
          <div className="flex w-max gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`h-10 rounded-full border px-5 text-[0.8rem] font-bold tracking-[0.08em] uppercase transition-all duration-300 ${
                  category === c ? 'border-ink bg-ink text-white' : 'border-stone bg-white text-ink hover:border-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} photos{category !== 'All' ? ` in ${category}` : ''}
      </p>

      <ul className="masonry">
        {filtered.map((item, i) => (
          <li key={`${item.category}-${item.alt}-${i}`} className="page-enter" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-xl text-left"
              aria-label={`Open photo: ${item.alt}`}
            >
              <div className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]">
                <SmartImage image={item} ratio={`${item.w}/${item.h}`} sizes="(min-width:1024px) 33vw, (min-width:560px) 50vw, 100vw" />
              </div>
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-[0.72rem] font-bold tracking-[0.15em] text-white uppercase">{item.category}</span>
                <Expand size={18} className="text-white" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Suspense fallback={null}>
          <Lightbox items={filtered} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </div>
  )
}
