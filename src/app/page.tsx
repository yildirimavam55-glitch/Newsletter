import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroCalendar } from "@/components/site/hero-calendar";
import { ExplainerFilm } from "@/components/site/explainer-film";
import { SecurityLayers } from "@/components/site/security-layers";
import { PLANS } from "@/lib/site";

const TRUST = ["Server in Frankfurt", "Anmeldung mit Code per E-Mail", "AVV inklusive", "Keine Kreditkarte"];

const STEPS = [
  { title: "Webseite und Kanäle verbinden", text: "Du gibst deine Webseite an und verbindest auf Wunsch Instagram oder Facebook über den offiziellen Login." },
  { title: "Markenprofil prüfen", text: "Die KI fasst zusammen, was du anbietest und wie du klingst. Du korrigierst es einmal, fertig." },
  { title: "Monatsplan freigeben", text: "Jeden Monat bekommst du Vorschläge mit Thema und Termin, abgeleitet aus dem, was bei dir neu ist." },
  { title: "Entwurf anpassen und senden", text: "Jeder Vorschlag ist ein fertiger Newsletter im Baukasten. Du änderst, was du willst, und planst den Versand." },
];

const SECURITY = [
  { title: "Zwei Schritte bei jeder Anmeldung", text: "Nach dem Passwort schicken wir dir einen Einmal-Code per E-Mail. Ein gestohlenes Passwort allein reicht nicht." },
  { title: "Europäische KI", text: "Unsere KI kommt von Mistral AI aus Frankreich. Sie liest nur deine öffentlichen Inhalte, nie deine Empfängerliste." },
  { title: "Keine Tracker, keine Fremdskripte", text: "Weder auf dieser Website noch in deinem Konto laden wir Analyse-Tools, Werbe-Pixel oder Schriften von Drittanbietern." },
  { title: "Lückenlose Nachweise", text: "Jede Einwilligung, jeder Import und jede Löschung wird protokolliert. Bei einer Prüfung hast du alles parat." },
];

const COMPARE = [
  { topic: "Abrechnung", typical: "Nach allen gespeicherten Kontakten", ours: "Nur aktive Kontakte" },
  { topic: "Inhalte", typical: "Du schreibst jeden Newsletter selbst", ours: "Fertige Entwürfe aus deinen eigenen Inhalten" },
  { topic: "Bei Auffälligkeiten", typical: "Konto oft ohne Erklärung gesperrt", ours: "Versand pausiert, du bekommst Ursache und Lösung" },
  { topic: "Datenstandort", typical: "Häufig USA oder unklar", ours: "Frankfurt am Main" },
  { topic: "Anmeldung", typical: "Meist nur Passwort", ours: "Passwort plus Code per E-Mail" },
];

const FAQ = [
  { q: "Was passiert nach den 14 Tagen?", a: "Du entscheidest. Ohne Upgrade wechselt dein Konto automatisch in den Gratis-Plan, nichts wird abgebucht und deine Daten bleiben erhalten." },
  { q: "Verschickt die KI etwas ohne mich?", a: "Nein. Jeder Newsletter braucht deine Freigabe. Im Pro-Plan kannst du die Freigabe per Klick in einer E-Mail erteilen." },
  { q: "Wie sicher ist mein Konto?", a: "Bei jeder Anmeldung fragen wir zusätzlich zum Passwort einen Einmal-Code ab, den wir an deine E-Mail-Adresse schicken. Deine Daten liegen verschlüsselt in Frankfurt." },
  { q: "Kann ich meine Kontakte mitnehmen und wieder exportieren?", a: "Ja. Import per CSV mit Prüfung auf ungültige Adressen, Export jederzeit. Abgemeldete bleiben abgemeldet." },
  { q: "Brauche ich technisches Wissen?", a: "Nein. Für die Absender-Domain führt dich ein Assistent Schritt für Schritt durch die Einstellungen bei deinem Webhoster." },
];

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-cobalt" aria-hidden="true">
      <path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white text-ink">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="paper-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-16 md:grid-cols-[1fr_1.1fr] md:pb-28 md:pt-24">
            <div className="flex flex-col gap-7">
              <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[3.6rem]">
                Dein Newsletter-Plan für den Monat. Schon geschrieben.
              </h1>
              <p className="max-w-[33rem] text-lg leading-relaxed text-ink-soft sm:text-xl">
                Wir lesen, was auf deiner Webseite und deinem Instagram neu ist, und legen dir jeden Monat fertige Newsletter vor. Du gibst nur noch frei.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/login?mode=signup" className="rounded-md bg-ink px-6 py-3.5 font-medium text-white shadow-lg shadow-ink/20 hover:bg-cobalt">
                  14 Tage kostenlos testen
                </Link>
                <Link href="#film" className="rounded-md border border-line bg-white px-6 py-3.5 font-medium hover:bg-paper">
                  In 10 Sekunden erklärt
                </Link>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
                {TRUST.map((t) => (
                  <li key={t} className="flex items-start gap-1.5">
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroCalendar />
          </div>
        </section>

        {/* Erklärfilm */}
        <section id="film" className="scroll-mt-8 bg-ink">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-28">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Von deiner Webseite zum fertigen Newsletter
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                Fünf Bilder, ein Ablauf. So arbeitet der KI-Redakteur für dich, jeden Monat aufs Neue.
              </p>
            </div>
            <ExplainerFilm />
          </div>
        </section>

        {/* Ablauf */}
        <section id="so-gehts" className="scroll-mt-8">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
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

        {/* Sicherheit */}
        <section id="datenschutz" className="scroll-mt-8 bg-ink text-white">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Sicherheit ist bei uns kein Aufpreis
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                Du bist für die Daten deiner Kunden verantwortlich. Darum schützen wir sie in jeder Schicht, in jedem Plan.
              </p>
              <dl className="mt-10 grid gap-7">
                {SECURITY.map((s) => (
                  <div key={s.title}>
                    <dt className="font-semibold">{s.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-white/70">{s.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="md:pt-2">
              <SecurityLayers />
            </div>
          </div>
        </section>

        {/* Vergleich */}
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Was du bei uns anders bekommst
            </h2>
            <div className="mt-10 overflow-x-auto rounded-xl border border-line bg-white">
              <table className="w-full min-w-[36rem] text-left">
                <thead className="border-b border-line text-sm text-ink-soft">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium" />
                    <th scope="col" className="px-5 py-4 font-medium">Bei vielen Anbietern</th>
                    <th scope="col" className="px-5 py-4 font-semibold text-ink">Bei uns</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((c) => (
                    <tr key={c.topic} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold">{c.topic}</th>
                      <td className="px-5 py-4 text-ink-soft">{c.typical}</td>
                      <td className="bg-note-soft/60 px-5 py-4 font-medium">{c.ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Preise */}
        <section id="preise" className="scroll-mt-8">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Du zahlst nur für aktive Kontakte</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft">
              Jedes Konto startet mit 14 Tagen Pro, ohne Kreditkarte. Danach wählst du deinen Plan oder bleibst kostenlos. Preise monatlich, zzgl. MwSt.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PLANS.map((p) => {
                const highlight = "highlight" in p && p.highlight;
                return (
                  <div
                    key={p.name}
                    className={`flex flex-col gap-4 rounded-xl p-6 ${highlight ? "bg-ink text-white shadow-xl shadow-ink/20" : "border border-line"}`}
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold">{p.name}</h3>
                      <p className={`text-sm ${highlight ? "text-white/70" : "text-ink-soft"}`}>{p.contacts}</p>
                    </div>
                    <p>
                      <span className="font-display text-4xl font-bold">{p.price}</span>
                      <span className={`text-sm ${highlight ? "text-white/70" : "text-ink-soft"}`}> / Monat</span>
                    </p>
                    <ul className="flex flex-col gap-2 text-sm">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <svg viewBox="0 0 16 16" className={`mt-0.5 size-4 shrink-0 ${highlight ? "text-note" : "text-cobalt"}`} aria-hidden="true">
                            <path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                    {highlight && <p className="mt-auto text-xs text-note">Hier steckt der KI-Redakteur drin.</p>}
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-ink-soft">
              Größere Listen: je weitere 5.000 Kontakte 15 € pro Monat. *Faire Nutzung: bis zu 12 Mails pro Kontakt und Monat.
            </p>
          </div>
        </section>

        {/* Risikofrei */}
        <section className="border-y border-line bg-note-soft">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 text-sm sm:grid-cols-4">
            {[
              ["14 Tage testen", "Alle Pro-Funktionen, ohne Kreditkarte."],
              ["Monatlich kündbar", "Keine Mindestlaufzeit, keine Kündigungsfrist."],
              ["Deine Daten gehören dir", "Export jederzeit per Klick."],
              ["Antwort auf Deutsch", "Support per E-Mail, werktags."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className="font-semibold">{t}</p>
                <p className="text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="fragen" className="scroll-mt-8">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-28">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Häufige Fragen</h2>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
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
        <section className="bg-ink">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Probier es mit deiner eigenen Webseite aus.
            </h2>
            <Link href="/login?mode=signup" className="rounded-md bg-note px-6 py-3.5 font-semibold text-ink hover:bg-white">
              14 Tage kostenlos testen
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
