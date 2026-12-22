import { Mail, MapPin, Phone } from 'lucide-react'
import { site, links } from '../config/site'
import { images } from '../config/images'
import { navItems } from '../data/content'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <a href="#home" className="flex items-center gap-4">
            <img src={images.logo} alt={`${site.name} logo`} className="h-16 w-16 rounded-full object-cover" loading="lazy" width="64" height="64" />
            <span className="leading-tight">
              <span className="block font-display text-2xl text-ivory">{site.name}</span>
              <span className="mt-1 block font-display text-base italic text-gold-light">{site.hinglishTagline}</span>
            </span>
          </a>
          <p className="max-w-sm text-sm leading-relaxed">
            {site.fullName}. A family clothing store in Auraiya since {site.established}, bringing quality, style and fair prices to men, women and children.
          </p>
          <SocialLinks className="text-ivory" />
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-[0.7rem] uppercase tracking-[0.28em] text-gold-light">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-sm md:grid-cols-1">
            {navItems.map((n) => <li key={n.href}><a href={n.href} className="hover:text-gold-light">{n.label}</a></li>)}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.7rem] uppercase tracking-[0.28em] text-gold-light">Get in touch</h2>
          <ul className="mt-5 flex flex-col gap-4 text-sm">
            <li><a href={links.mail} className="flex items-center gap-3 break-all hover:text-gold-light"><Mail className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />{site.email}</a></li>
            <li><a href={links.tel} className="flex items-center gap-3 hover:text-gold-light"><Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />{site.phone.display}</a></li>
            <li><a href={links.directions} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold-light"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />{site.address.short}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-ivory/50 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Est. {site.established} · Auraiya, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  )
}
