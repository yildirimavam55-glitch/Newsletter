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
    <div className="flex flex-1 flex-col bg-night text-snow">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
        <h1 className="font-serif text-4xl font-medium tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-mist">Stand: {updated}</p>
        {draft && (
          <p role="note" className="mt-6 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm text-gold-soft">
            Entwurf: Dieser Text wird vor dem Launch von einer Fachanwältin bzw. einem Fachanwalt für
            IT-Recht geprüft. Platzhalter in eckigen Klammern werden ersetzt.
          </p>
        )}
        <div className="legal mt-10 flex flex-col gap-4 leading-relaxed text-mist [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-snow [&_h3]:mt-4 [&_h3]:font-semibold [&_h3]:text-snow [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-gold [&_a]:underline">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
