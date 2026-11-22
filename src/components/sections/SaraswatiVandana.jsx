import { saraswati } from '../../data/media'

const shloka = [
  'या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता ।',
  'या वीणावरदण्डमण्डितकरा या श्वेतपद्मासना ॥',
  'या ब्रह्माच्युतशङ्करप्रभृतिभिर्देवैः सदा वन्दिता ।',
  'सा मां पातु सरस्वती भगवती निःशेषजाड्यापहा ॥',
]

/**
 * Saraswati Vandana — a calm, formal tribute to Maa Saraswati, goddess of
 * knowledge, music and the arts. About page only. No sound, minimal motion.
 */
export default function SaraswatiVandana() {
  return (
    <section className="section bg-[#0a1a31] text-white" aria-labelledby="vandana-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <figure className="mx-auto w-full max-w-[380px]" data-reveal="fade">
          <div className="rounded-t-[999px] rounded-b-2xl bg-gradient-to-b from-[#e8cf8e] via-bronze to-[#7a5513] p-[4px] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[14px] bg-[#0a1a31]">
              <img
                src={saraswati.src}
                srcSet={saraswati.srcSet}
                sizes="380px"
                alt={saraswati.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[1/1.3] w-full object-cover object-[50%_18%]"
              />
            </div>
          </div>
          <figcaption className="mt-4 text-center text-[0.72rem] text-white/45">{saraswati.credit}</figcaption>
        </figure>

        <div>
          <p className="font-devanagari text-[1.05rem] text-bronze-light" data-reveal>
            ॥ श्री सरस्वत्यै नमः ॥
          </p>
          <h2 id="vandana-title" className="mt-4 text-[2.1rem] leading-[1.12] text-white sm:text-[2.8rem]" data-reveal>
            Saraswati Vandana
          </h2>
          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/70" data-reveal>
            Maa Saraswati is revered as the goddess of knowledge, music and the arts. Her invocation reflects the values we hold dear — clarity of mind, humility in learning and respect for wisdom.
          </p>

          <blockquote className="mt-9 border-l-2 border-bronze pl-6 sm:pl-8" data-reveal>
            <div lang="sa" className="font-devanagari space-y-2 text-[1.05rem] leading-[1.9] text-[#f3e2b6] sm:text-[1.2rem]">
              {shloka.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-6 max-w-xl text-[0.92rem] leading-relaxed text-white/60 italic">
              “May Goddess Saraswati — fair as the jasmine, the moon and snow, robed in white, her hands adorned with the veena, seated on a white lotus, ever revered by Brahma, Vishnu and Shiva — protect us and remove all ignorance.”
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
