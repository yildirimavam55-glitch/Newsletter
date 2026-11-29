import Link from "next/link";
import { SITE } from "@/lib/site";
import { getDict } from "@/i18n";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/i18n/config";

export function SiteHeader({ lang = "de" }: { lang?: Locale }) {
  const t = getDict(lang).nav;
  const home = `/${lang}`;
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-night/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href={home} className="font-serif text-xl font-semibold tracking-tight text-snow">
          {SITE.name}
        </Link>
        <nav aria-label="Navigation" className="hidden items-center gap-7 text-sm text-mist lg:flex">
          <Link href={`${home}#film`} className="hover:text-snow">{t.how}</Link>
          <Link href={`${home}#demo`} className="hover:text-snow">{t.demo}</Link>
          <Link href={`${home}#beispiele`} className="hover:text-snow">{t.examples}</Link>
          <Link href={`${home}#sicherheit`} className="hover:text-snow">{t.security}</Link>
          <Link href={`${home}#preise`} className="hover:text-snow">{t.pricing}</Link>
        </nav>
        <div className="flex items-center gap-3 text-sm">
          <details className="relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-mist hover:text-snow" aria-label={t.language}>
              {lang.toUpperCase()}
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </summary>
            <ul className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-white/10 bg-night-2 py-1 shadow-xl">
              {LOCALES.map((l) => (
                <li key={l}>
                  <Link href={`/${l}`} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} className={`block px-4 py-2 hover:bg-white/[0.06] ${l === lang ? "text-gold" : "text-snow"}`}>
                    {LOCALE_NAMES[l]}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          <Link href={`/login?lang=${lang}`} className="hidden text-mist hover:text-snow sm:inline">{t.login}</Link>
          <Link href={`/login?mode=signup&lang=${lang}`} className="rounded-full bg-gold px-4 py-2 font-semibold text-night hover:bg-gold-soft">
            {t.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
