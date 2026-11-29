import type { Dict, Example } from "@/i18n";

/** Hero-Motiv: so sieht das Produkt aus. Beispieldaten eines fiktiven Unternehmens. */
export function ProductScreen({ t, example }: { t: Dict["product"]; example: Example }) {
  return (
    <figure aria-label={`${t.heading} – ${t.caption}`} className="relative">
      <div className="gold-edge overflow-hidden rounded-2xl bg-night-2">
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-xs text-mist">{t.window}</span>
        </div>
        <div className="grid grid-cols-[7.5rem_1fr] text-sm">
          <nav className="hidden flex-col gap-1 border-r border-white/[0.06] p-3 text-mist sm:flex" aria-hidden="true">
            {t.nav.map((n, i) => (
              <span key={n} className={`rounded-md px-2 py-1.5 ${i === 1 ? "bg-white/[0.06] text-snow" : ""}`}>{n}</span>
            ))}
          </nav>
          <div className="col-span-2 flex flex-col gap-3 p-4 sm:col-span-1 sm:p-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-serif text-lg text-snow">{t.heading}</p>
              <span className="shrink-0 text-xs text-gold">{t.badge}</span>
            </div>
            {example.plan.map((d, i) => (
              <div
                key={d.title}
                className="note-land flex items-start gap-3 rounded-xl border border-white/[0.07] bg-night-3/60 p-3"
                style={{ ["--tilt" as string]: "0deg", ["--delay" as string]: `${200 + i * 220}ms` }}
              >
                <span className="w-12 shrink-0 text-xs text-mist">{d.date}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-snow">{d.title}</p>
                  <p className="truncate text-xs text-mist">{t.from}: {d.source}</p>
                </div>
                <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[11px] sm:inline ${i === 2 ? "bg-white/[0.07] text-mist" : "bg-gold/15 text-gold"}`}>
                  {i === 2 ? t.draft : t.ready}
                </span>
              </div>
            ))}
            <div className="mt-1 flex items-center justify-between gap-3 rounded-xl bg-gold/10 px-3 py-2.5">
              <span className="text-xs text-gold-soft">{t.footer}</span>
              <span className="shrink-0 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-night">{t.approve}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-mist/70">{t.caption}</figcaption>
    </figure>
  );
}
