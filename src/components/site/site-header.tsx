import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tight text-ink">
          {SITE.name}
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 text-sm text-ink-soft md:flex">
          <Link href="/#so-gehts" className="hover:text-ink">So funktioniert’s</Link>
          <Link href="/#datenschutz" className="hover:text-ink">Datenschutz</Link>
          <Link href="/#preise" className="hover:text-ink">Preise</Link>
          <Link href="/#fragen" className="hover:text-ink">Fragen</Link>
        </nav>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/login" className="text-ink-soft hover:text-ink">Anmelden</Link>
          <Link
            href="/login?mode=signup"
            className="rounded-md bg-cobalt px-4 py-2 font-medium text-white hover:bg-cobalt-dark"
          >
            Kostenlos starten
          </Link>
        </div>
      </div>
    </header>
  );
}
