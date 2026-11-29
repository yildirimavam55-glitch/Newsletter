import Link from "next/link";

const features = [
  {
    title: "KI-Redakteur",
    text: "Wir lesen deine Webseite und Social-Media-Kanäle und schlagen dir jeden Monat einen fertigen Newsletter-Plan vor.",
  },
  {
    title: "DSGVO-sicher",
    text: "Server in Frankfurt, AVV per Klick, Double-Opt-in mit Einwilligungsnachweis. Empfängerdaten gehen nie an die KI.",
  },
  {
    title: "Fair abgerechnet",
    text: "Du zahlst nur für aktive Kontakte. Abgemeldete und ungültige Adressen kosten nichts.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-20">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Newsletter, die sich fast von selbst schreiben.
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Datenschutzkonformes E-Mail-Marketing für kleine Unternehmen – mit einer KI, die deine
          Inhalte kennt. Du gibst nur noch frei.
        </p>
        <div className="flex gap-3">
          <Link
            href="/login?mode=signup"
            className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
          >
            Kostenlos starten
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Anmelden
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <h2 className="mb-2 font-semibold">{f.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{f.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
