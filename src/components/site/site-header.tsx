import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-night/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight text-snow">
          {SITE.name}
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 text-sm text-mist md:flex">
          <Link href="/#film" className="hover:text-snow">So funktioniert’s</Link>
          <Link href="/#funktionen" className="hover:text-snow">Funktionen</Link>
          <Link href="/#sicherheit" className="hover:text-snow">Sicherheit</Link>
          <Link href="/#preise" className="hover:text-snow">Preise</Link>
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/login" className="hidden text-mist hover:text-snow sm:inline">Anmelden</Link>
          <Link href="/login?mode=signup" className="rounded-full bg-gold px-4 py-2 font-semibold text-night hover:bg-gold-soft">
            14 Tage testen
          </Link>
        </div>
      </div>
    </header>
  );
}
