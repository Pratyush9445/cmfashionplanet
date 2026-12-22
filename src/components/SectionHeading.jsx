export default function SectionHeading({ eyebrow, title, intro, align = 'center', light = false }) {
  const centered = align === 'center'
  return (
    <header className={`reveal flex flex-col gap-4 ${centered ? 'items-center text-center mx-auto' : 'items-start'} max-w-2xl`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`font-display text-4xl leading-[1.1] sm:text-5xl ${light ? 'text-ivory' : 'text-ink'}`}>{title}</h2>
      <span className="rule" aria-hidden="true" />
      {intro && <p className={`text-base leading-relaxed sm:text-lg ${light ? 'text-ivory/70' : 'text-stone'}`}>{intro}</p>}
    </header>
  )
}
