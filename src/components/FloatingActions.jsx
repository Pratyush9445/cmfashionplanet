import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { links } from '../config/site'
import { WhatsAppIcon } from './Icons'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-8 sm:right-8">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-ink text-gold-light shadow-lg transition-all duration-500 hover:bg-gold hover:text-ink ${showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      {links.whatsapp && (
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/25 transition-transform duration-300 hover:scale-110" aria-label="Chat with us on WhatsApp">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-25" aria-hidden="true" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </a>
      )}
    </div>
  )
}
