import { ArrowRight, MapPin } from 'lucide-react'
import { site } from '../config/site'
import { images } from '../config/images'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[640px] items-end overflow-hidden bg-ink sm:min-h-[100svh] sm:items-center">
      <img src={images.hero} alt="" className="hero-zoom absolute inset-0 h-full w-full object-cover" fetchpriority="high" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-0">
        <div className="max-w-2xl">
          <p className="eyebrow rise flex items-center gap-3" style={{ animationDelay: '.15s' }}>
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            {site.fullName} · Est. {site.established}
          </p>
          <h1 className="rise mt-6 font-display text-5xl leading-[1.02] text-ivory sm:text-7xl lg:text-[5.5rem]" style={{ animationDelay: '.3s' }}>
            Style That <em className="text-gold-light">Defines</em> You.
          </h1>
          <p className="rise mt-6 flex items-center gap-4 font-display text-2xl italic text-gold-light sm:text-3xl" style={{ animationDelay: '.42s' }}>
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            {site.hinglishTagline}
            <span className="text-base not-italic text-gold" aria-hidden="true">★</span>
          </p>
          <p className="rise mt-7 max-w-xl text-lg font-light leading-relaxed text-ivory/80" style={{ animationDelay: '.5s' }}>
            Thoughtfully chosen clothing for men, women and children. Quality fabrics, the season's
            styles and honest prices, all under one roof in Auraiya.
          </p>
          <div className="rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '.7s' }}>
            <a href="#collections" className="btn btn-gold">Explore Collections <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href="#visit" className="btn btn-outline-light"><MapPin className="h-4 w-4" aria-hidden="true" /> Visit Our Store</a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/60 sm:flex" aria-hidden="true">
        Scroll <span className="h-px w-12 bg-ivory/40" />
      </div>
    </section>
  )
}
