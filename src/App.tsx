export default function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="font-display text-6xl font-light tracking-tight">
        Nova Creative Studio
      </h1>
      <p className="text-sm uppercase tracking-[0.3em] text-charcoal/60">
        Developed by MEJ Innovation
      </p>
      <div className="flex gap-3">
        <span className="rounded-full bg-blush px-5 py-2 text-sm">Blush</span>
        <span className="rounded-full bg-sand px-5 py-2 text-sm">Sand</span>
        <span className="rounded-full bg-charcoal px-5 py-2 text-sm text-cream">
          Charcoal
        </span>
      </div>
    </div>
  )
}