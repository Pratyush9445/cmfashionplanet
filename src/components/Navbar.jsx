import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { site, links } from '../config/site'
import { images } from '../config/images'
import { navItems } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let current = '#home'
      for (const item of navItems) {
        const el = document.querySelector(item.href)
        if (el && el.getBoundingClientRect().top <= 120) current = item.href
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-ink/95 py-3 shadow-lg shadow-black/20 backdrop-blur' : 'bg-transparent py-5'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={images.logo} alt="" className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/50" width="44" height="44" />
          <span className="leading-none">
            <span className="block whitespace-nowrap font-display text-xl tracking-wide text-ivory">CM Fashion Planet</span>
            <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.32em] text-gold-light">Since {site.established}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 xl:flex">
          {navItems.slice(0, -1).map((item) => (
            <li key={item.href}>
              <a href={item.href} className={`relative whitespace-nowrap py-2 text-[0.8rem] uppercase tracking-[0.16em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${active === item.href ? 'text-gold-light after:scale-x-100' : 'text-ivory/85 after:scale-x-0 hover:text-ivory hover:after:scale-x-100'}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 xl:flex">
          <a href={links.tel} className="hidden items-center gap-2 whitespace-nowrap text-sm text-ivory/85 hover:text-gold-light 2xl:flex" aria-label={`Call ${site.phone.display}`}>
            <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone.display}
          </a>
          <a href="#contact" className="btn btn-gold whitespace-nowrap !px-5 !py-3">Contact Us</a>
        </div>

        <button type="button" className="text-ivory xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      <div id="mobile-menu" className={`overflow-hidden transition-[max-height] duration-500 xl:hidden ${open ? 'max-h-[calc(100vh-70px)]' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-1 px-5 pb-8 pt-4 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block border-b border-ivory/10 py-4 font-display text-2xl text-ivory hover:text-gold-light">
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-6 flex flex-col gap-3">
            <a href={links.tel} className="btn btn-gold"><Phone className="h-4 w-4" /> Call {site.phone.display}</a>
            <a href={links.mail} className="btn btn-outline-light break-all">{site.email}</a>
          </li>
        </ul>
      </div>
    </header>
  )
}
