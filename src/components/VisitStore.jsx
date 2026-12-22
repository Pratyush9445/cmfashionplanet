import { Clock, MapPin, Navigation } from 'lucide-react'
import { site, links } from '../config/site'
import { images } from '../config/images'
import SectionHeading from './SectionHeading'
import Photo from './Photo'

export default function VisitStore() {
  return (
    <section id="visit" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Visit Our Store" title="Come see, touch and try it on." intro="We're in Sardar Bazar, Auraiya, near T.D. School. Here's how to find us and when we're open." />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <div className="reveal flex flex-col overflow-hidden bg-sand shadow-sm lg:col-span-3">
            {import.meta.env.VITE_NO_MAP_EMBED ? (
              // Used only for the Claude Artifact preview, which cannot embed other sites
              <a href={links.directions} target="_blank" rel="noopener noreferrer" className="group flex h-full min-h-[340px] flex-col items-center justify-center gap-4 bg-ink p-10 text-center text-ivory lg:min-h-[460px]">
                <MapPin className="h-10 w-10 text-gold-light transition-transform group-hover:-translate-y-1" aria-hidden="true" />
                <span className="font-display text-3xl">{site.fullName}</span>
                <span className="max-w-sm text-sm text-ivory/70">{site.address.lines.join(', ')}</span>
                <span className="btn btn-gold mt-2">Open in Google Maps</span>
              </a>
            ) : (
              <iframe
              title={`Map showing ${site.name}, ${site.address.short}`}
              src={links.mapEmbed}
              className="h-[340px] w-full border-0 grayscale-[35%] sm:h-[420px] lg:h-full lg:min-h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              />
            )}
          </div>

          <div className="reveal flex flex-col gap-6 lg:col-span-2">
            <Photo src={images.storeExterior} alt="CM Fashion Planet store front" label="Store exterior photo" className="aspect-[16/9] w-full" />

            <div className="flex flex-col gap-6 bg-ink p-8 text-ivory">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.25em] text-gold-light">Address</h3>
                  <address className="mt-2 not-italic leading-relaxed">
                    <span className="font-display text-xl">{site.name}</span><br />
                    {site.address.lines.map((l) => <span key={l}>{l}<br /></span>)}
                  </address>
                  {!site.address.isComplete && <p className="mt-2 text-xs text-ivory/50">Full street address coming soon. Use Get Directions or call us for the exact location.</p>}
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                <div className="flex-1">
                  <h3 className="text-[0.7rem] uppercase tracking-[0.25em] text-gold-light">Opening Hours</h3>
                  {site.hours.length ? (
                    <dl className="mt-2 flex flex-col gap-1">
                      {site.hours.map((h) => (
                        <div key={h.days} className="flex justify-between gap-4 text-sm">
                          <dt className="text-ivory/70">{h.days}</dt><dd className="tabular-nums">{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-ivory/75">Please call <a href={links.tel} className="text-ivory underline decoration-gold underline-offset-4">{site.phone.display}</a> for today's timings before your visit.</p>
                  )}
                </div>
              </div>


              <a href={links.directions} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
