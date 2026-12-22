import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Info } from 'lucide-react'
import { site, links } from '../config/site'
import { WhatsAppIcon } from './Icons'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'

const empty = { name: '', email: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email address.'
    if (form.phone && !/^[+\d][\d\s-]{7,}$/.test(form.phone)) err.phone = 'Please enter a valid phone number, or leave it blank.'
    if (form.message.trim().length < 5) err.message = 'Please write a short message.'
    return err
  }

  const submit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) return
    // No server: this opens the visitor's email app with the message pre-filled.
    const subject = `Website enquiry from ${form.name}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || '-'}\n\n${form.message}`
    window.location.href = `${links.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus(`Your email app should now open with your message to ${site.email}. Press Send there to deliver it.`)
  }

  const field = 'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-ink placeholder:text-stone/60 focus:border-gold focus:outline-none focus:ring-0'

  const channels = [
    { icon: Phone, label: 'Call us', value: site.phone.display, href: links.tel },
    { icon: Mail, label: 'Email us', value: site.email, href: links.mail },
  ]

  return (
    <section id="contact" className="bg-sand/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Contact Us" title="We'd love to hear from you." intro="Questions about a collection, sizes or a special occasion? Call, email or WhatsApp us, or send a message below." />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal flex flex-col gap-4">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="group flex items-center gap-5 bg-ivory p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-gold-light transition-colors group-hover:bg-gold group-hover:text-ink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.68rem] uppercase tracking-[0.25em] text-stone">{label}</span>
                  <span className="mt-1 block break-words font-display text-lg text-ink sm:text-xl">{value}</span>
                </span>
              </a>
            ))}

            {links.whatsapp && (
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f8f4e] text-white hover:bg-[#1a7a43]">
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </a>
            )}

            <a href="#visit" className="flex items-center gap-2 text-sm text-stone underline decoration-gold underline-offset-4 hover:text-ink">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" /> Planning a visit? See our address, map and timings
            </a>

            <div className="mt-2 flex items-center gap-4 text-stone">
              <span className="text-[0.68rem] uppercase tracking-[0.25em]">Follow us</span>
              <SocialLinks />
            </div>
          </div>

          <form onSubmit={submit} noValidate className="reveal flex flex-col gap-6 bg-ivory p-7 shadow-sm sm:p-10" aria-describedby="form-note">
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                { name: 'name', label: 'Full name', type: 'text', auto: 'name', required: true },
                { name: 'email', label: 'Email address', type: 'email', auto: 'email', required: true },
              ].map((f) => (
                <div key={f.name}>
                  <label htmlFor={`contact-${f.name}`} className="text-[0.68rem] uppercase tracking-[0.22em] text-stone">{f.label}{f.required && ' *'}</label>
                  <input id={`contact-${f.name}`} name={f.name} type={f.type} autoComplete={f.auto} value={form[f.name]} onChange={update} className={field} aria-invalid={!!errors[f.name]} aria-describedby={errors[f.name] ? `${f.name}-error` : undefined} />
                  {errors[f.name] && <p id={`${f.name}-error`} className="mt-2 text-sm text-red-700">{errors[f.name]}</p>}
                </div>
              ))}
            </div>
            <div>
              <label htmlFor="contact-phone" className="text-[0.68rem] uppercase tracking-[0.22em] text-stone">Phone (optional)</label>
              <input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} />
              {errors.phone && <p id="phone-error" className="mt-2 text-sm text-red-700">{errors.phone}</p>}
            </div>
            <div>
              <label htmlFor="contact-message" className="text-[0.68rem] uppercase tracking-[0.22em] text-stone">Message *</label>
              <textarea id="contact-message" name="message" rows="4" value={form.message} onChange={update} className={`${field} resize-none`} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
              {errors.message && <p id="message-error" className="mt-2 text-sm text-red-700">{errors.message}</p>}
            </div>
            <button type="submit" className="btn btn-dark self-start"><Send className="h-4 w-4" aria-hidden="true" /> Send Message</button>
            {status && <p role="status" className="border-l-2 border-gold bg-sand/60 px-4 py-3 text-sm text-ink">{status}</p>}
            <p id="form-note" className="flex gap-2 text-xs leading-relaxed text-stone">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              This form isn't connected to a server. Pressing Send Message opens your own email app with your message ready to send to {site.email}.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
