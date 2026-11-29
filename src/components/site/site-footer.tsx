import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-ink-soft md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <p className="font-display text-lg font-bold text-ink">{SITE.name}</p>
          <p>{SITE.claim}. Server in Frankfurt am Main.</p>
        </div>
        <nav aria-label="Rechtliches" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/impressum" className="hover:text-ink">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-ink">Datenschutzerklärung</Link>
          <Link href="/agb" className="hover:text-ink">AGB</Link>
          <Link href="/avv" className="hover:text-ink">Auftragsverarbeitung (AVV)</Link>
        </nav>
      </div>
    </footer>
  );
}
