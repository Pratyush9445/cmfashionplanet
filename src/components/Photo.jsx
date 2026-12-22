import { Camera } from 'lucide-react'

/**
 * Image with a branded fallback. When `src` is null, shows an elegant
 * "photo coming soon" frame so the layout never looks broken.
 */
export default function Photo({ src, alt, label = 'Photo coming soon', className = '', imgClassName = '', eager = false }) {
  if (!src) {
    return (
      <div className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-ink text-center text-ivory ${className}`} role="img" aria-label={`${label} (coming soon)`}>
        <div className="absolute inset-3 border border-gold/40" aria-hidden="true" />
        <span className="font-display text-5xl text-gold">CM</span>
        <span className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.28em] text-ivory/70">
          <Camera className="h-3.5 w-3.5" aria-hidden="true" /> {label}
        </span>
        <span className="text-[0.65rem] tracking-widest text-ivory/40">COMING SOON</span>
      </div>
    )
  }
  return (
    <div className={`overflow-hidden bg-sand ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover ${imgClassName}`} />
    </div>
  )
}
