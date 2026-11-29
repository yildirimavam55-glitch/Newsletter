import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroCalendar } from "@/components/site/hero-calendar";
import { PLANS } from "@/lib/site";

const STEPS = [
  { title: "Webseite und Kanäle verbinden", text: "Du gibst deine Webseite an und verbindest auf Wunsch Instagram oder Facebook über den offiziellen Login." },
  { title: "Markenprofil prüfen", text: "Die KI fasst zusammen, was du anbietest und wie du klingst. Du korrigierst es einmal, fertig." },
  { title: "Monatsplan freigeben", text: "Jeden Monat bekommst du Vorschläge mit Thema und Termin, abgeleitet aus dem, was bei dir neu ist." },
  { title: "Entwurf anpassen und senden", text: "Jeder Vorschlag ist ein fertiger Newsletter im Baukasten. Du änderst, was du willst, und planst den Versand." },
];

const PRIVACY_FACTS = [
  { title: "Server in Frankfurt", text: "Datenbank, Versand und Backups laufen in der EU. Keine Übertragung von Empfängerdaten in Drittländer durch uns." },
  { title: "Die KI sieht keine Empfänger", text: "Die KI liest nur deine öffentlichen Inhalte. Namen und Adressen deiner Abonnenten bekommt sie nie." },
  { title: "Double-Opt-in mit Nachweis", text: "Jede Anmeldung wird bestätigt und mit Zeitpunkt und Einwilligungstext gespeichert. Abmelden geht mit einem Klick." },
  { title: "AVV per Klick", text: "Den Auftragsverarbeitungsvertrag nach Art. 28 DSGVO schließt du direkt bei der Registrierung ab." },
  { title: "Getrennte Daten pro Kunde", text: "Jede Firma sieht ausschließlich ihre eigenen Daten, technisch erzwungen in der Datenbank." },
  { title: "Diese Website setzt keine Tracking-Cookies", text: "Kein Analyse-Tool, keine Werbe-Pixel, keine Schriften von Drittanbietern. Darum gibt es hier auch keinen Cookie-Banner." },
];

const FAQ = [
  { q: "Brauche ich technisches Wissen?", a: "Nein. Für die Absender-Domain führt dich ein Assistent Schritt für Schritt durch die Einstellungen bei deinem Webhoster." },
  { q: "Verschickt die KI etwas ohne mich?", a: "Nein. Jeder Newsletter braucht deine Freigabe. Im Pro-Plan kannst du die Freigabe per Klick in einer E-Mail erteilen." },
  { q: "Wofür zahle ich genau?", a: "Nur für aktive Kontakte. Abgemeldete und unzustellbare Adressen zählen nicht mit. Du kannst monatlich kündigen." },
  { q: "Kann ich meine Kontakte von einem anderen Anbieter mitnehmen?", a: "Ja, per CSV-Import. Wir prüfen die Liste vorher auf ungültige Adressen und Doppelte. Abgemeldete bleiben abgemeldet." },
  { q: "Warum sperrt ihr nicht einfach wie andere Anbieter?", a: "Wenn Werte auffällig sind, pausieren wir den Versand und zeigen dir genau, was los ist und wie du es behebst. Gesperrt wird nur bei eindeutigem Missbrauch." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white text-ink">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero: Monatsplan als zentrales Motiv */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1fr_1.1fr] md:py-24">
          <div className="flex flex-col gap-6">
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Dein Newsletter-Plan für den Monat. Schon geschrieben.
            </h1>
            <p className="max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              {`Wir lesen, was auf deiner Webseite und deinem Instagram neu ist, und schlagen dir jeden Monat fertige Newsletter vor. Du gibst nur noch frei. Datenschutzkonform, mit Servern in Frankfurt.`}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/login?mode=signup" className="rounded-md bg-cobalt px-5 py-3 font-medium text-white hover:bg-cobalt-dark">
                Kostenlos starten
              </Link>
              <Link href="#so-gehts" className="rounded-md border border-line px-5 py-3 font-medium hover:bg-paper">
                So funktioniert’s
              </Link>
            </div>
            <p className="text-sm text-ink-soft">Bis 250 Kontakte kostenlos. Keine Kreditkarte nötig.</p>
          </div>
          <HeroCalendar />
        </section>

        {/* Ablauf: echte Reihenfolge, daher nummeriert */}
        <section id="so-gehts" className="scroll-mt-8 border-t border-line bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              In vier Schritten zum ersten Newsletter
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-3 border-t-2 border-ink pt-4">
                  <span className="font-display text-3xl font-bold text-cobalt" aria-hidden="true">{i + 1}</span>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Datenschutz: dunkle Fläche, konkrete Fakten */}
        <section id="datenschutz" className="scroll-mt-8 bg-ink text-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Datenschutz ist bei uns kein Kleingedrucktes
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                Du bist für die Daten deiner Kunden verantwortlich. Wir machen es dir leicht, das ernst zu nehmen.
              </p>
            </div>
            <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {PRIVACY_FACTS.map((f) => (
                <div key={f.title} className="border-l-2 border-note pl-4">
                  <dt className="font-semibold">{f.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/70">{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Preise */}
        <section id="preise" className="scroll-mt-8">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Du zahlst nur für aktive Kontakte</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft">
              Abgemeldete und unzustellbare Adressen kosten nichts. Monatlich kündbar, Preise zzgl. MwSt.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PLANS.map((p) => {
                const highlight = "highlight" in p && p.highlight;
                return (
                  <div
                    key={p.name}
                    className={`flex flex-col gap-4 rounded-lg p-6 ${highlight ? "bg-note-soft ring-2 ring-ink" : "border border-line"}`}
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold">{p.name}</h3>
                      <p className="text-sm text-ink-soft">{p.contacts}</p>
                    </div>
                    <p>
                      <span className="font-display text-4xl font-bold">{p.price}</span>
                      <span className="text-sm text-ink-soft"> / Monat</span>
                    </p>
                    <ul className="flex flex-col gap-2 text-sm">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span aria-hidden="true" className="text-cobalt">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    {highlight && <p className="mt-auto text-xs font-medium">Hier steckt der KI-Redakteur drin.</p>}
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-ink-soft">
              Größere Listen: je weitere 5.000 Kontakte 15 € pro Monat. *Faire Nutzung: bis zu 12 Mails pro Kontakt und Monat.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="fragen" className="scroll-mt-8 border-t border-line bg-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Häufige Fragen</h2>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-cobalt transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-[60ch] leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Abschluss */}
        <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight">
            Probier es mit deiner eigenen Webseite aus.
          </h2>
          <Link href="/login?mode=signup" className="rounded-md bg-cobalt px-5 py-3 font-medium text-white hover:bg-cobalt-dark">
            Kostenlos starten
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
