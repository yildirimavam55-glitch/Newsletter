import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ProductScreen } from "@/components/site/product-screen";
import { ExplainerFilm } from "@/components/site/explainer-film";
import { SecurityLayers } from "@/components/site/security-layers";
import { SignupCta } from "@/components/site/signup-cta";
import { MobileCta } from "@/components/site/mobile-cta";
import { PLANS } from "@/lib/site";

const TRUST = ["Keine Kreditkarte", "Server in Frankfurt", "KI aus Europa", "Monatlich kündbar"];

const PAINS = [
  { q: "„Was soll ich diesen Monat schreiben?“", a: "Die KI liest deine Webseite und deine Posts und schlägt Themen vor, die wirklich zu dir passen." },
  { q: "„Ich komme einfach nicht dazu.“", a: "Jeder Vorschlag ist ein fertiger Entwurf. Lesen, anpassen, freigeben: ein paar Minuten statt eines Abends." },
  { q: "„Ist das überhaupt DSGVO-konform?“", a: "Double-Opt-in, Einwilligungsnachweis, AVV und Server in Frankfurt sind eingebaut, nicht nachträglich angeflanscht." },
];

const FEATURES = [
  { title: "Webseiten- und Social-Media-Prüfung", text: "Wir prüfen deine Quellen regelmäßig auf Neues: ein neues Angebot, geänderte Öffnungszeiten, ein Post, der gut ankam." },
  { title: "Monatsplanung", text: "Zum Monatsanfang liegt ein Plan mit Themen und Terminen bereit, inklusive Feiertagen und Saison." },
  { title: "Automatische Entwürfe", text: "Text, Bilder aus deinen Quellen, Buttons und drei Betreffzeilen zur Auswahl, in deinen Markenfarben." },
  { title: "Baukasten", text: "Alles bleibt frei bearbeitbar: Blöcke verschieben, Texte ändern, Vorschau für Handy und Desktop." },
  { title: "Saubere Listen", text: "Import mit Prüfung auf ungültige und doppelte Adressen. Abgemeldete bleiben abgemeldet. Export jederzeit." },
  { title: "Zustellung im Posteingang", text: "Ein Assistent richtet deine Absender-Domain mit SPF, DKIM und DMARC ein, damit deine Mails nicht im Spam landen." },
];

const SECURITY = [
  { title: "Zwei Schritte bei jeder Anmeldung", text: "Nach dem Passwort bestätigst du per E-Mail. Ein gestohlenes Passwort allein öffnet dein Konto nicht." },
  { title: "Durchgesetzt in der Datenbank", text: "Selbst wer unsere Oberfläche umgeht, sieht ohne zweiten Schritt keine Kundendaten." },
  { title: "Europäische KI ohne Empfängerdaten", text: "Mistral AI aus Frankreich liest nur deine öffentlichen Inhalte, nie deine Kontaktliste." },
  { title: "Keine Tracker, keine Fremdskripte", text: "Keine Analyse-Tools, keine Werbe-Pixel, keine Schriften von Drittanbietern. Auch nicht auf dieser Seite." },
];

const COMPARE = [
  { topic: "Abrechnung", typical: "Nach allen gespeicherten Kontakten", ours: "Nur aktive Kontakte" },
  { topic: "Inhalte", typical: "Du schreibst jeden Newsletter selbst", ours: "Fertige Entwürfe aus deinen eigenen Inhalten" },
  { topic: "Bei Auffälligkeiten", typical: "Konto oft ohne Erklärung gesperrt", ours: "Versand pausiert, du bekommst Ursache und Lösung" },
  { topic: "Datenstandort", typical: "Häufig USA oder unklar", ours: "Frankfurt am Main" },
  { topic: "Anmeldung", typical: "Meist nur Passwort", ours: "Passwort plus Bestätigung per E-Mail" },
];

const FAQ = [
  { q: "Was passiert nach den 14 Tagen?", a: "Du entscheidest. Ohne Upgrade wechselt dein Konto automatisch in den Gratis-Plan. Nichts wird abgebucht, deine Daten bleiben erhalten." },
  { q: "Verschickt die KI etwas ohne mich?", a: "Nein. Jeder Newsletter braucht deine Freigabe." },
  { q: "Wie sicher ist mein Konto?", a: "Jede Anmeldung braucht dein Passwort und eine Bestätigung per E-Mail. Die Datenbank prüft das selbst, deine Daten liegen verschlüsselt in Frankfurt." },
  { q: "Kann ich meine Kontakte mitnehmen?", a: "Ja, per CSV-Import mit Prüfung. Exportieren kannst du jederzeit." },
  { q: "Brauche ich technisches Wissen?", a: "Nein. Für die Absender-Domain führt dich ein Assistent Schritt für Schritt durch die Einstellungen bei deinem Webhoster." },
];

function Tick({ className = "text-gold" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`mt-0.5 size-4 shrink-0 ${className}`} aria-hidden="true">
      <path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionCta() {
  return (
    <Link href="/login?mode=signup" className="mt-10 inline-flex rounded-full border border-gold/50 px-5 py-2.5 text-sm font-semibold text-gold hover:bg-gold hover:text-night">
      14 Tage kostenlos testen
    </Link>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-night text-snow">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="night-glow">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-16 md:grid-cols-[1fr_1.05fr] md:pb-28 md:pt-24">
            <div className="flex flex-col gap-7">
              <h1 className="font-serif text-[2.75rem] font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-[4rem]">
                Newsletter, die sich selbst schreiben.
              </h1>
              <p className="max-w-[33rem] text-lg leading-relaxed text-mist sm:text-xl">
                Unser KI-Redakteur liest deine Webseite und deine Social-Media-Kanäle und legt dir jeden Monat fertige Newsletter vor. Du gibst nur noch frei. Sicher gehostet in Frankfurt.
              </p>
              <SignupCta />
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-mist">
                {TRUST.map((t) => (
                  <li key={t} className="flex items-start gap-1.5">
                    <Tick />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <ProductScreen />
          </div>
        </section>

        {/* Problem → Lösung */}
        <section className="border-t border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="max-w-3xl font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">
              Du weißt, dass Newsletter wirken. Es fehlt nur die Zeit, sie zu schreiben.
            </h2>
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {PAINS.map((p) => (
                <div key={p.q} className="border-t border-gold/40 pt-5">
                  <p className="font-serif text-xl text-snow">{p.q}</p>
                  <p className="mt-3 leading-relaxed text-mist">{p.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Erklärfilm */}
        <section id="film" className="scroll-mt-20 bg-night-2">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-28">
            <div>
              <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">
                In zehn Sekunden erklärt
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-mist">
                Von deiner Webseite zum fertigen Newsletter. So arbeitet der KI-Redakteur jeden Monat für dich.
              </p>
              <SectionCta />
            </div>
            <ExplainerFilm />
          </div>
        </section>

        {/* Funktionen */}
        <section id="funktionen" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">
              Alles, was ein guter Newsletter braucht. Nichts, was dich aufhält.
            </h2>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] md:grid-cols-3 md:grid-rows-3">
              <div className="flex flex-col justify-between gap-8 bg-night-2 p-8 md:row-span-3">
                <div>
                  <p className="text-sm text-gold">Das Herzstück</p>
                  <h3 className="mt-2 font-serif text-2xl">Der KI-Redakteur</h3>
                  <p className="mt-3 leading-relaxed text-mist">
                    Er kennt dein Angebot, deinen Tonfall und deine Farben. Jeden Monat schlägt er dir Themen vor, schreibt die Entwürfe und erinnert dich an die Freigabe.
                  </p>
                </div>
                <ul className="flex flex-col gap-2 text-sm text-snow">
                  {["Markenprofil aus deiner Webseite", "Vorschläge mit Quelle, keine erfundenen Fakten", "Deutsch, Englisch, Türkisch und mehr"].map((t) => (
                    <li key={t} className="flex gap-2">
                      <Tick />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              {FEATURES.map((f) => (
                <div key={f.title} className="bg-night p-7">
                  <h3 className="font-semibold text-snow">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sicherheit */}
        <section id="sicherheit" className="scroll-mt-20 bg-night-2">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">
                Sicherheit ist bei uns kein Aufpreis
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-mist">
                Du bist für die Daten deiner Kunden verantwortlich. Wir schützen sie in jeder Schicht, in jedem Plan.
              </p>
              <dl className="mt-10 grid gap-7">
                {SECURITY.map((s) => (
                  <div key={s.title}>
                    <dt className="font-semibold text-snow">{s.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-mist">{s.text}</dd>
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
        <section>
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">
              Was du bei uns anders bekommst
            </h2>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-white/[0.08]">
              <table className="w-full min-w-[36rem] text-left">
                <thead className="border-b border-white/[0.08] text-sm text-mist">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium" />
                    <th scope="col" className="px-5 py-4 font-medium">Bei vielen Anbietern</th>
                    <th scope="col" className="px-5 py-4 font-semibold text-gold">Bei uns</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((c) => (
                    <tr key={c.topic} className="border-b border-white/[0.06] last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold">{c.topic}</th>
                      <td className="px-5 py-4 text-mist">{c.typical}</td>
                      <td className="bg-gold/[0.07] px-5 py-4 font-medium">{c.ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Preise */}
        <section id="preise" className="scroll-mt-20 bg-night-2">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">Du zahlst nur für aktive Kontakte</h2>
            <p className="mt-4 max-w-2xl text-lg text-mist">
              Jedes Konto startet mit 14 Tagen Pro, ohne Kreditkarte. Danach wählst du deinen Plan oder bleibst kostenlos. Preise monatlich, zzgl. MwSt.
            </p>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PLANS.map((p) => {
                const highlight = "highlight" in p && p.highlight;
                return (
                  <div
                    key={p.name}
                    className={`flex flex-col gap-4 rounded-2xl p-6 ${highlight ? "gold-edge bg-night-3" : "border border-white/[0.08] bg-night"}`}
                  >
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-2xl">{p.name}</h3>
                      {highlight && <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-semibold text-night">Empfohlen</span>}
                    </div>
                    <p className="text-sm text-mist">{p.contacts}</p>
                    <p>
                      <span className="font-serif text-4xl">{p.price}</span>
                      <span className="text-sm text-mist"> / Monat</span>
                    </p>
                    <ul className="flex flex-col gap-2 text-sm">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <Tick className={highlight ? "text-gold" : "text-mist"} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/login?mode=signup"
                      className={`mt-auto rounded-full py-2.5 text-center text-sm font-semibold ${highlight ? "bg-gold text-night hover:bg-gold-soft" : "border border-white/15 hover:bg-white/[0.06]"}`}
                    >
                      Testphase starten
                    </Link>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-mist">
              Größere Listen: je weitere 5.000 Kontakte 15 € pro Monat. *Faire Nutzung: bis zu 12 Mails pro Kontakt und Monat.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="fragen" className="scroll-mt-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-28">
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">Häufige Fragen</h2>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-gold transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-[60ch] leading-relaxed text-mist">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Abschluss */}
        <section id="start" className="night-glow border-t border-white/[0.06]">
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center md:py-32">
            <h2 className="font-serif text-4xl font-medium leading-tight sm:text-6xl">
              Dein erster Entwurf ist in zehn Minuten fertig.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-mist">
              Registrieren, Webseite angeben, Vorschlag ansehen. Kostenlos, ohne Kreditkarte, jederzeit kündbar.
            </p>
            <div className="mt-10 flex w-full justify-center">
              <SignupCta size="lg" />
            </div>
            <ol className="mt-14 grid w-full gap-4 text-left sm:grid-cols-3">
              {[
                ["Konto anlegen", "E-Mail und Passwort, Bestätigung per Mail."],
                ["Webseite angeben", "Die KI erstellt dein Markenprofil."],
                ["Ersten Entwurf erhalten", "Ansehen, anpassen, freigeben."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-night-2/60 p-5">
                  <span className="font-serif text-2xl text-gold" aria-hidden="true">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-sm text-mist">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileCta />
    </div>
  );
}
