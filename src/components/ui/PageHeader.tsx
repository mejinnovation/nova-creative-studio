type Props = {
  eyebrow: string
  title: string
  text?: string
}

export default function PageHeader({ eyebrow, title, text }: Props) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:pt-24">
      <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
        {eyebrow}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl font-light leading-[1.1] md:text-6xl">
        {title}
      </h1>
      {text && <p className="mt-6 max-w-xl text-charcoal/70">{text}</p>}
    </header>
  )
}