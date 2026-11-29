/** Hero-Motiv: Der Monatsplan, den die KI für ein Beispiel-Café vorschlägt.
 *  Dezember 2026 beginnt an einem Dienstag. Rein statisch, kein JavaScript. */

const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const FIRST_WEEKDAY = 1; // 0 = Montag → 1. Dezember 2026 ist Dienstag
const DAYS = 31;

const NOTES: Record<number, { title: string; source: string; tilt: string; delay: string }> = {
  3: { title: "Adventsfrühstück: jetzt reservieren", source: "aus deinem Instagram-Post", tilt: "-2deg", delay: "250ms" },
  15: { title: "Öffnungszeiten zwischen den Jahren", source: "neu auf deiner Webseite", tilt: "1.5deg", delay: "550ms" },
  19: { title: "Gutscheine als Last-Minute-Geschenk", source: "Saison-Idee", tilt: "-1deg", delay: "850ms" },
};

export function HeroCalendar() {
  const cells: (number | null)[] = [
    ...Array.from({ length: FIRST_WEEKDAY }, () => null),
    ...Array.from({ length: DAYS }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);

  return (
    <figure
      aria-label="Beispiel: KI-Monatsplan für ein Café im Dezember mit drei Newsletter-Vorschlägen"
      className="rounded-xl border border-line bg-white p-4 shadow-[0_24px_48px_-24px_rgba(20,33,61,0.35)] sm:p-5"
    >
      <div className="mb-3 flex items-baseline justify-between">
        <p className="font-display text-lg font-semibold text-ink">Dezember 2026</p>
        <p className="text-xs text-ink-soft">Café Lindner · Monatsplan</p>
      </div>
      <div className="grid grid-cols-7 border-l border-t border-line text-[11px] sm:text-xs">
        {WEEKDAYS.map((d) => (
          <div key={d} className="border-b border-r border-line bg-paper px-1.5 py-1 text-ink-soft">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          const note = day ? NOTES[day] : undefined;
          return (
            <div key={i} className="relative min-h-16 border-b border-r border-line p-1 sm:min-h-20">
              {day && <span className={note ? "font-semibold text-ink" : "text-ink-soft"}>{day}</span>}
              {note && (
                <div
                  className="note-land absolute left-1 top-5 z-10 w-[180%] rounded-sm bg-note p-1.5 hyphens-auto break-words text-[9.5px] leading-tight text-ink shadow-md sm:w-[175%] sm:p-2 sm:text-xs"
                  style={{ ["--tilt" as string]: note.tilt, ["--delay" as string]: note.delay }}
                >
                  <p className="font-semibold">{note.title}</p>
                  <p className="text-ink-soft">{note.source}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-3 text-xs text-ink-soft">
        Drei Vorschläge, fertig geschrieben. Du gibst frei oder änderst.
      </figcaption>
    </figure>
  );
}
