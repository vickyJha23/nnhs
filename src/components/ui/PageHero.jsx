import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'
import TileBar from './TileBar'

/**
 * Inner-page hero. Dark, calm, with breadcrumb. If a photo is supplied it
 * sits behind a soft overlay; otherwise the crest-pattern background is used.
 */
export default function PageHero({ eyebrow, title, intro, image, breadcrumb, children }) {
  const hasPhoto = !!image?.src
  return (
    <section className="bg-grain relative isolate overflow-hidden bg-crest-pattern pt-36 pb-20 text-white md:pt-44 md:pb-28">
      {hasPhoto && (
        <>
          <SmartImage image={image} fill priority className="-z-20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" aria-hidden="true" />
        </>
      )}
      <div className="container-x relative">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-8 page-enter">
            <ol className="flex items-center gap-1.5 text-[0.78rem] text-white/60">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="text-white/90">
                {breadcrumb}
              </li>
            </ol>
          </nav>
        )}
        <div className="max-w-3xl page-enter">
          <TileBar className="mb-6" />
          {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
          <h1 className="mt-4 text-[2.5rem] leading-[1.05] font-semibold text-white sm:text-[3.25rem] lg:text-[4rem]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-white/75 md:text-[1.15rem]">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
