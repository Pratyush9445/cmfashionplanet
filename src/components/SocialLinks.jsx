import { Instagram } from 'lucide-react'
import { site } from '../config/site'

// To add another network later, import its icon and add an entry here + in site.social
const items = [
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
]

/** Live links when a URL is set in site.js; otherwise a non-clickable "coming soon" badge. */
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {items.map(({ key, label, Icon }) => {
        const url = site.social[key]
        const base = 'flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300'
        return (
          <li key={key}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${label}`} className={`${base} border-gold/60 text-gold-light hover:bg-gold hover:text-ink`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ) : (
              <span title={`${label} page coming soon`} aria-label={`${label} page coming soon`} role="img" className={`${base} cursor-not-allowed border-current opacity-40`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
