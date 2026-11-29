import type { Dict } from "@/i18n";

/** Schutzschichten als verschachtelte Ebenen: Jede Schicht umschließt die nächste,
 *  innen liegen die Daten deiner Empfänger. */
export function SecurityLayers({ t }: { t: Dict["security"] }) {
  const last = t.layers.length - 1;
  return (
    <div className="flex flex-col" role="list" aria-label={t.layersLabel}>
      {t.layers.map((l, i) => (
        <div
          key={l.name}
          role="listitem"
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            marginInline: `${i * 14}px`,
            marginTop: i ? "-8px" : 0,
            borderColor: i === last ? "var(--color-gold)" : "rgba(255,255,255,0.18)",
            background: i === last ? "rgba(212,178,106,0.12)" : `rgba(255,255,255,${0.03 + i * 0.03})`,
          }}
        >
          <p className="font-semibold text-white">{l.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">{l.detail}</p>
        </div>
      ))}
    </div>
  );
}
