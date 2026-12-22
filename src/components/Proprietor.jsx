import { Quote } from 'lucide-react'
import { site } from '../config/site'
import { images } from '../config/images'
import Photo from './Photo'

export default function Proprietor() {
  const p = site.proprietor
  return (
    <section id="proprietor" className="bg-sand/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="reveal relative mx-auto w-full max-w-sm">
          <div className="absolute -right-4 -top-4 h-full w-full border border-gold" aria-hidden="true" />
          <Photo src={images.proprietor} alt={`${p.name || 'Proprietor'}, ${p.title} of ${site.name}`} label="Proprietor photo" className="relative aspect-[4/5] w-full shadow-xl" imgClassName="object-[50%_30%]" />
        </div>

        <div className="flex flex-col gap-7">
          <div className="reveal flex flex-col gap-4">
            <p className="eyebrow">Meet the Proprietor</p>
            <h2 className="font-display text-4xl leading-[1.1] sm:text-5xl">{p.name || 'A personal welcome'}</h2>
            <p className="text-[0.75rem] uppercase tracking-[0.25em] text-stone">{p.title}, {site.name}</p>
            <span className="rule" aria-hidden="true" />
          </div>
          <p className="reveal text-lg leading-relaxed text-stone">{p.intro}</p>
          <blockquote className="reveal relative border-l-2 border-gold pl-6">
            <Quote className="absolute -left-3 -top-3 h-6 w-6 bg-[#efe7d9] text-gold" aria-hidden="true" />
            <p className="font-display text-xl italic leading-relaxed text-ink sm:text-2xl">{p.message}</p>
          </blockquote>
          <div className="reveal bg-ivory p-6">
            <h3 className="text-[0.7rem] uppercase tracking-[0.25em] text-gold">Our Vision & Values</h3>
            <p className="mt-3 leading-relaxed text-ink/80">{p.vision}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
