import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroLive } from "@/components/site/hero-live";
import { Marquee } from "@/components/site/marquee";
import { StoryScroll } from "@/components/site/story-scroll";
import { AgentsCarousel } from "@/components/site/agents-carousel";
import { SecurityLayers } from "@/components/site/security-layers";
import { SignupCta } from "@/components/site/signup-cta";
import { MobileCta } from "@/components/site/mobile-cta";
import { DemoStudio } from "@/components/site/demo-studio";
import { Gallery } from "@/components/site/gallery";
import { Reveal } from "@/components/site/reveal";
import { getDict } from "@/i18n";
import { isLocale } from "@/i18n/config";

function Tick({ className = "text-gold" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`mt-0.5 size-4 shrink-0 ${className}`} aria-hidden="true">
      <path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const H2 = "font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]";
const WRAP = "mx-auto max-w-6xl px-6 py-20 md:py-28";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  const signupHref = `/login?mode=signup&lang=${lang}`;

  return (
    <div className="flex flex-1 flex-col bg-night text-snow">
      <SiteHeader lang={lang} />

      <main className="flex-1">
        {/* Hero: Live-Ablauf als Hauptbild */}
        <section className="night-glow">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:pb-24 lg:pt-20">
            <div className="flex flex-col gap-7">
              <h1 className="font-serif text-[2.6rem] font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-[3.8rem]">{t.hero.title}</h1>
              <p className="max-w-[33rem] text-lg leading-relaxed text-mist sm:text-xl">{t.hero.text}</p>
              <SignupCta t={t.signup} lang={lang} />
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-mist">
                {t.hero.trust.map((x) => (
                  <li key={x} className="flex items-start gap-1.5">
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="#demo" className="self-start text-sm text-gold underline-offset-4 hover:underline">{t.hero.secondary}</Link>
            </div>
            <HeroLive t={t.live} examples={t.examples} />
          </div>
        </section>

        <Marquee items={t.marquee} />

        {/* Problem → Lösung */}
        <section>
          <div className={WRAP}>
            <Reveal>
              <h2 className={`max-w-3xl ${H2}`}>{t.pains.title}</h2>
            </Reveal>
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {t.pains.items.map((p, i) => (
                <Reveal key={p.q} delay={i * 120} className="border-t border-gold/40 pt-5">
                  <p className="font-serif text-xl text-snow">{p.q}</p>
                  <p className="mt-3 leading-relaxed text-mist">{p.a}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Ablauf als Scroll-Story */}
        <section id="film" className="scroll-mt-20 bg-night-2">
          <div className={WRAP}>
            <StoryScroll t={t.story} example={t.examples[1]} />
          </div>
        </section>

        {/* KI-Agenten */}
        <section id="agenten" className="scroll-mt-20 overflow-hidden">
          <div className={WRAP}>
            <AgentsCarousel t={t.agents} />
          </div>
        </section>

        {/* Live-Demo: Analyse + Baukasten */}
        <section className="border-t border-white/[0.06] bg-night-2">
          <div className={WRAP}>
            <DemoStudio sim={t.sim} builder={t.builder} examples={t.examples} />
          </div>
        </section>

        {/* Beispiel-Newsletter */}
        <section id="beispiele" className="scroll-mt-20 overflow-hidden">
          <div className={WRAP}>
            <Gallery t={t.gallery} examples={t.examples} unsubscribe={t.builder.unsubscribe} />
          </div>
        </section>

        {/* Sicherheit */}
        <section id="sicherheit" className="scroll-mt-20 bg-night-2">
          <div className={`grid grid-cols-[minmax(0,1fr)] gap-14 md:grid-cols-2 ${WRAP}`}>
            <div>
              <Reveal>
                <h2 className={H2}>{t.security.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-mist">{t.security.text}</p>
              </Reveal>
              <dl className="mt-10 grid gap-7">
                {t.security.items.map((s, i) => (
                  <Reveal key={s.title} delay={i * 90}>
                    <dt className="font-semibold text-snow">{s.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-mist">{s.text}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
            <Reveal delay={150} className="md:pt-2">
              <SecurityLayers t={t.security} />
            </Reveal>
          </div>
        </section>

        {/* Vergleich */}
        <section>
          <div className={WRAP}>
            <Reveal>
              <h2 className={`max-w-2xl ${H2}`}>{t.compare.title}</h2>
            </Reveal>
            <Reveal delay={100} className="mt-10 overflow-x-auto rounded-2xl border border-white/[0.08]">
              <table className="w-full min-w-[36rem] text-left">
                <thead className="border-b border-white/[0.08] text-sm text-mist">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium" />
                    <th scope="col" className="px-5 py-4 font-medium">{t.compare.typical}</th>
                    <th scope="col" className="px-5 py-4 font-semibold text-gold">{t.compare.ours}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.compare.rows.map((c) => (
                    <tr key={c.topic} className="border-b border-white/[0.06] last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold">{c.topic}</th>
                      <td className="px-5 py-4 text-mist">{c.typical}</td>
                      <td className="bg-gold/[0.07] px-5 py-4 font-medium">{c.ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>

        {/* Preise */}
        <section id="preise" className="scroll-mt-20 bg-night-2">
          <div className={WRAP}>
            <Reveal>
              <h2 className={H2}>{t.pricing.title}</h2>
              <p className="mt-4 max-w-2xl text-lg text-mist">{t.pricing.text}</p>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.pricing.plans.map((p, i) => {
                const highlight = "highlight" in p && p.highlight;
                return (
                  <Reveal key={p.name} delay={i * 90} className={`flex flex-col gap-4 rounded-2xl p-6 transition-transform hover:-translate-y-1 ${highlight ? "gold-edge bg-night-3" : "border border-white/[0.08] bg-night"}`}>
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-2xl">{p.name}</h3>
                      {highlight && <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-semibold text-night">{t.pricing.recommended}</span>}
                    </div>
                    <p className="text-sm text-mist">{p.contacts}</p>
                    <p>
                      <span className="font-serif text-4xl">{p.price}</span>
                      <span className="text-sm text-mist"> {t.pricing.perMonth}</span>
                    </p>
                    <ul className="flex flex-col gap-2 text-sm">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <Tick className={highlight ? "text-gold" : "text-mist"} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link href={signupHref} className={`mt-auto rounded-full py-2.5 text-center text-sm font-semibold ${highlight ? "bg-gold text-night hover:bg-gold-soft" : "border border-white/15 hover:bg-white/[0.06]"}`}>
                      {t.pricing.cta}
                    </Link>
                  </Reveal>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-mist">{t.pricing.footnote}</p>
          </div>
        </section>

        {/* FAQ */}
        <section id="fragen" className="scroll-mt-20">
          <div className={`grid gap-10 md:grid-cols-[1fr_2fr] ${WRAP}`}>
            <Reveal>
              <h2 className={H2}>{t.faq.title}</h2>
            </Reveal>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {t.faq.items.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-gold transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-[60ch] leading-relaxed text-mist">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Abschluss */}
        <section id="start" className="night-glow border-t border-white/[0.06]">
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center md:py-32">
            <Reveal>
              <h2 className="font-serif text-4xl font-medium leading-tight sm:text-6xl">{t.close.title}</h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-mist">{t.close.text}</p>
            </Reveal>
            <div className="mt-10 flex w-full justify-center">
              <SignupCta t={t.signup} lang={lang} size="lg" />
            </div>
            <ol className="mt-14 grid w-full gap-4 text-left sm:grid-cols-3">
              {t.close.steps.map((s, i) => (
                <Reveal as="li" key={s.t} delay={i * 120} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-night-2/60 p-5">
                  <span className="font-serif text-2xl text-gold" aria-hidden="true">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{s.t}</p>
                    <p className="text-sm text-mist">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
      <MobileCta label={t.mobileCta} lang={lang} />
    </div>
  );
}
