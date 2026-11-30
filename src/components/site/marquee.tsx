/** Laufband mit Branchen, für die der KI-Redakteur arbeitet. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.06] bg-night-2 py-5" aria-label={items.join(", ")}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-night-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-night-2 to-transparent" />
      <ul className="marquee-track flex w-max gap-10 whitespace-nowrap" aria-hidden="true">
        {row.map((item, i) => (
          <li key={i} className="flex items-center gap-10 font-serif text-2xl text-snow/80">
            {item}
            <span className="size-1.5 rounded-full bg-gold" />
          </li>
        ))}
      </ul>
    </div>
  );
}
