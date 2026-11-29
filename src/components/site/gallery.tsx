import type { Dict, Example } from "@/i18n";
import { NewsletterPreview } from "./newsletter-preview";

/** Galerie mit Beispiel-Newslettern aus vier Branchen, nebeneinander scrollbar. */
export function Gallery({ t, examples, unsubscribe }: { t: Dict["gallery"]; examples: Example[]; unsubscribe: string }) {
  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">{t.title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-mist">{t.text}</p>
      </div>
      <div className="-mx-6 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6" tabIndex={0} aria-label={t.title}>
        {examples.map((ex) => (
          <article key={ex.id} className="w-[19rem] shrink-0 snap-start sm:w-[21rem]">
            <p className="mb-3 flex items-center gap-2 text-sm text-mist">
              <span className="size-2.5 rounded-full" style={{ background: ex.color }} />
              {ex.label} · <span className="text-snow">{ex.brand}</span>
            </p>
            <div className="pointer-events-none origin-top">
              <NewsletterPreview blocks={ex.blocks} color={ex.color} brand={ex.brand} subject={ex.subject} unsubscribeLabel={unsubscribe} narrow />
            </div>
          </article>
        ))}
      </div>
      <p className="text-xs text-mist/80">{t.note}</p>
    </div>
  );
}
