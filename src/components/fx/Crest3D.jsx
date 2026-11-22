import { Crest } from '../ui/Logo'
import TileBar from '../ui/TileBar'
import { school } from '../../data/schoolData'

/**
 * The crest as a slowly rotating 3D medallion (front: crest, back: motto).
 * Rotation pauses on hover; static for reduced motion.
 */
export default function Crest3D({ size = 300 }) {
  const h = Math.round(size * 1.115)
  return (
    <div className="group mx-auto [perspective:1200px]" style={{ width: size, height: h }}>
      <div className="crest-spin relative h-full w-full [transform-style:preserve-3d] group-hover:[animation-play-state:paused]">
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <Crest width={size} className="drop-shadow-[0_30px_40px_rgb(11_31_58/0.45)]" />
        </div>
        <div className="bg-grain absolute inset-[6%] flex flex-col items-center justify-center rounded-[46%_46%_50%_50%/30%_30%_70%_70%] border-4 border-bronze/70 bg-crest-pattern p-8 text-center text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <TileBar />
          <p className="mt-5 font-serif text-[1.5rem] leading-tight">{school.crestMotto}</p>
          <p className="mt-3 text-[0.7rem] font-bold tracking-[0.25em] text-bronze-light uppercase">Estd. {school.established}</p>
          <p className="mt-1 text-[0.7rem] text-white/60">{school.marathiName}</p>
        </div>
      </div>
    </div>
  )
}
