import { Gem, Shirt, HeartHandshake, BadgeIndianRupee, Store } from 'lucide-react'
import { features } from '../data/content'
import SectionHeading from './SectionHeading'

const icons = { Gem, Shirt, HeartHandshake, BadgeIndianRupee, Store }

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <span className="pointer-events-none absolute -right-10 top-6 select-none font-display text-[16rem] leading-none text-ivory/[0.03] sm:text-[22rem]" aria-hidden="true">CM</span>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading light eyebrow="Why Choose Us" title="Why Auraiya shops with us." />
        <ul className="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f, i) => {
            const Icon = icons[f.icon]
            return (
              <li key={f.title} className="reveal group flex flex-col gap-5 bg-ink p-8 transition-colors duration-500 hover:bg-ink-soft" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold-light transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl">{f.title}</h3>
                <p className="text-sm leading-relaxed text-ivory/65">{f.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
