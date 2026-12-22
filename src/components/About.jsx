import { site } from '../config/site'
import { images } from '../config/images'
import Photo from './Photo'
import SectionHeading from './SectionHeading'

const years = new Date().getFullYear() - site.established

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <div className="reveal relative order-2 lg:order-1">
          <Photo src={images.aboutStore} alt="Clothing on display inside the store" label="Store interior photo" className="aspect-[4/5] w-full sm:w-11/12" />
          <div className="absolute -left-3 top-8 bg-ink px-6 py-5 text-ivory shadow-xl sm:-left-6">
            <p className="font-display text-5xl text-gold-light">{years}+</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-[0.25em]">Years in Auraiya</p>
          </div>
        </div>

        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <SectionHeading align="left" eyebrow="About Us" title="A neighbourhood store with a fashion house eye." />
          <div className="reveal flex flex-col gap-5 text-lg leading-relaxed text-stone">
            <p>
              Since {site.established}, <strong className="font-medium text-ink">{site.name}</strong>, known to many as
              {' '}{site.fullName}, has dressed families across Auraiya for everyday life and life's big moments.
            </p>
            <p>
              We handpick every collection for fit, fabric and finish, then price it fairly. Whether you need a
              crisp shirt for the office, a festive outfit for a wedding or comfortable clothes for the kids,
              you'll find it here, along with people who are happy to help.
            </p>
          </div>
          <dl className="reveal grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
            {[
              ['Quality', 'Checked fabrics'],
              ['Style', 'Fresh each season'],
              ['Service', 'Personal attention'],
            ].map(([term, desc]) => (
              <div key={term}>
                <dt className="font-display text-xl text-ink sm:text-2xl">{term}</dt>
                <dd className="mt-1 text-sm text-stone">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
