import Link from "next/link";
import { SITE } from "@/lib/site";
import { getDict } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function SiteFooter({ lang = "de" }: { lang?: Locale }) {
  const t = getDict(lang).footer;
  return (
    <footer className="border-t border-white/[0.06] bg-night">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 text-sm text-mist md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <p className="font-serif text-lg font-semibold text-snow">{SITE.name}</p>
          <p className="mt-1">{t.claim}</p>
        </div>
        <nav aria-label={t.legal} className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/impressum" className="hover:text-snow">{t.imprint}</Link>
          <Link href="/datenschutz" className="hover:text-snow">{t.privacy}</Link>
          <Link href="/agb" className="hover:text-snow">{t.terms}</Link>
          <Link href="/avv" className="hover:text-snow">{t.dpa}</Link>
        </nav>
      </div>
    </footer>
  );
}
