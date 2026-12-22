import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { gallery } from '../data/content'
import SectionHeading from './SectionHeading'
import Photo from './Photo'

const sizeClass = { tall: 'sm:row-span-2', wide: 'sm:col-span-2' }

export default function Gallery() {
  const photos = gallery.filter((g) => g.src)
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  return (
    <section id="gallery" className="bg-sand/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Photo Gallery" title="Step inside CM Fashion Planet." intro="A glimpse of our store, our displays and the collections waiting for you. Tap any photo to view it larger." />
        <ul className="mt-16 grid grid-flow-row-dense auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-4">
          {gallery.map((item, i) => (
            <li key={i} className={`reveal ${sizeClass[item.size] || ''}`}>
              {item.src ? (
                <button type="button" onClick={() => setIndex(photos.indexOf(item))} className="group relative block h-full w-full overflow-hidden" aria-label={`View larger: ${item.caption}`}>
                  <Photo src={item.src} alt={item.alt} className="h-full" imgClassName={`transition-transform duration-700 group-hover:scale-105 ${item.focus === 'top' ? 'object-[50%_22%]' : ''}`} />
                  <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/80 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="font-display text-xl text-ivory">{item.caption}</span>
                    <ZoomIn className="h-5 w-5 text-gold-light" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <Photo src={null} label={item.placeholder || item.caption} className="h-full" />
              )}
            </li>
          ))}
        </ul>
      </div>

      {index !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={photos[index].caption} onClick={close}>
          <button type="button" onClick={close} className="absolute right-4 top-4 p-2 text-ivory hover:text-gold-light" aria-label="Close gallery" autoFocus>
            <X className="h-8 w-8" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-2 p-3 text-ivory hover:text-gold-light sm:left-6" aria-label="Previous photo">
            <ChevronLeft className="h-9 w-9" />
          </button>
          <figure className="flex max-h-full max-w-5xl flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <img src={photos[index].src} alt={photos[index].alt} className="max-h-[78vh] w-auto object-contain shadow-2xl" />
            <figcaption className="text-center">
              <span className="font-display text-2xl text-ivory">{photos[index].caption}</span>
              <span className="ml-3 text-xs tracking-[0.2em] text-ivory/50">{index + 1} / {photos.length}</span>
            </figcaption>
          </figure>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-2 p-3 text-ivory hover:text-gold-light sm:right-6" aria-label="Next photo">
            <ChevronRight className="h-9 w-9" />
          </button>
        </div>
      )}
    </section>
  )
}
