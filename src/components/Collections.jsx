import { ArrowUpRight } from 'lucide-react'
import { collections } from '../data/content'
import SectionHeading from './SectionHeading'
import Photo from './Photo'

export default function Collections() {
  return (
    <section id="collections" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Our Collections" title="Something for every occasion." intro="Browse by category, then come in to see the full range in person. Stock changes often, so there is always something new on the rails." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <a key={c.id} href="#visit" className="reveal group relative block overflow-hidden bg-ink" style={{ transitionDelay: `${(i % 3) * 90}ms` }} aria-label={`${c.name}: ${c.description} See it in store.`}>
              <Photo src={c.image} alt="" label={c.name} className="aspect-[4/5]" imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-7">
                <span className="text-[0.65rem] uppercase tracking-[0.3em] text-gold-light">Collection</span>
                <h3 className="font-display text-3xl text-ivory">{c.name}</h3>
                <p className="max-h-0 overflow-hidden text-sm leading-relaxed text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100 max-lg:max-h-24 max-lg:opacity-100">
                  {c.description}
                </p>
                <span className="mt-2 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-ivory">
                  See in store <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
