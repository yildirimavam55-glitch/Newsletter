import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function LegalPage({
  title,
  updated,
  draft,
  children,
}: {
  title: string;
  updated: string;
  draft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col bg-white text-ink">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
        <h1 className="font-display text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-ink-soft">Stand: {updated}</p>
        {draft && (
          <p role="note" className="mt-6 rounded-md bg-note-soft p-4 text-sm">
            Entwurf: Dieser Text wird vor dem Launch von einer Fachanwältin bzw. einem Fachanwalt für
            IT-Recht geprüft. Platzhalter in eckigen Klammern werden ersetzt.
          </p>
        )}
        <div className="legal mt-10 flex flex-col gap-4 leading-relaxed text-ink-soft [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:mt-4 [&_h3]:font-semibold [&_h3]:text-ink [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-cobalt [&_a]:underline">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
