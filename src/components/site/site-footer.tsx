import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-night">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 text-sm text-mist md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <p className="font-serif text-lg font-semibold text-snow">{SITE.name}</p>
          <p className="mt-1">Newsletter mit KI-Redakteur. Daten in Frankfurt, KI aus Europa.</p>
        </div>
        <nav aria-label="Rechtliches" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/impressum" className="hover:text-snow">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-snow">Datenschutzerklärung</Link>
          <Link href="/agb" className="hover:text-snow">AGB</Link>
          <Link href="/avv" className="hover:text-snow">Auftragsverarbeitung (AVV)</Link>
        </nav>
      </div>
    </footer>
  );
}
