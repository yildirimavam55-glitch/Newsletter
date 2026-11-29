/** Schutzschichten als verschachtelte Ebenen: Jede Schicht umschließt die nächste,
 *  innen liegen die Daten deiner Empfänger. */

const LAYERS = [
  { name: "Dein Konto", detail: "Passwort plus Bestätigungscode per E-Mail bei jeder Anmeldung" },
  { name: "Die Anwendung", detail: "Strenge Content-Security-Policy, verschlüsselte Verbindungen, keine Drittanbieter-Skripte" },
  { name: "Die Datenbank", detail: "Verschlüsselt gespeichert in Frankfurt, jede Firma technisch getrennt" },
  { name: "Die Daten deiner Empfänger", detail: "Nur für dich sichtbar. Die KI bekommt sie nie zu sehen." },
];

export function SecurityLayers() {
  return (
    <div className="flex flex-col" role="list" aria-label="Schutzschichten von außen nach innen">
      {LAYERS.map((l, i) => (
        <div
          key={l.name}
          role="listitem"
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            marginInline: `${i * 14}px`,
            marginTop: i ? "-8px" : 0,
            borderColor: i === LAYERS.length - 1 ? "var(--color-gold)" : "rgba(255,255,255,0.18)",
            background: i === LAYERS.length - 1 ? "rgba(212,178,106,0.12)" : `rgba(255,255,255,${0.03 + i * 0.03})`,
          }}
        >
          <p className="font-semibold text-white">{l.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">{l.detail}</p>
        </div>
      ))}
    </div>
  );
}
