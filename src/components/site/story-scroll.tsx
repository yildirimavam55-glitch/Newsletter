"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict, Example } from "@/i18n";

/** Scroll-Storytelling: Links wechselt das Bild, während rechts die Schritte vorbeiziehen. */
export function StoryScroll({ t, example }: { t: Dict["story"]; example: Example }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">{t.title}</h2>
      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
        <div className="hidden md:block">
          <div className="sticky top-28">
            <StoryVisual step={active} example={example} />
          </div>
        </div>
        <ol className="flex flex-col">
          {t.steps.map((s, i) => (
            <li
              key={s.t}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className="flex min-h-[auto] flex-col justify-center gap-4 border-l border-white/10 py-8 pl-6 md:min-h-[55vh] md:py-0"
              style={{ borderColor: active === i ? "var(--color-gold)" : undefined }}
            >
              <span className={`font-serif text-5xl transition-colors duration-300 ${active === i ? "text-gold" : "text-white/20"}`} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className={`font-serif text-2xl transition-colors duration-300 sm:text-3xl ${active === i ? "text-snow" : "text-snow/60"}`}>{s.t}</h3>
              <p className="max-w-md text-lg leading-relaxed text-mist">{s.d}</p>
              <div className="md:hidden">
                <StoryVisual step={i} example={example} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function StoryVisual({ step, example }: { step: number; example: Example }) {
  return (
    <div className="gold-edge relative aspect-[4/3] overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_30%_20%,#1c2a4d,#0b1224_75%)] p-6">
      <div key={step} className="film-frame flex h-full items-center justify-center">
        {step === 0 && (
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm text-[#1d2433] shadow-2xl">
              <svg viewBox="0 0 16 16" className="size-4 text-[#8a93a5]" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m11 11 3 3" stroke="currentColor" strokeWidth="1.5" /></svg>
              {example.domain}
              <span className="ml-auto rounded-full bg-gold px-3 py-1 text-xs font-semibold text-night">→</span>
            </div>
            <div className="mt-4 flex justify-center gap-2">
              {["Instagram", "Facebook"].map((n) => (
                <span key={n} className="film-pop rounded-full border border-white/20 px-3 py-1 text-xs text-snow">+ {n}</span>
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="w-full max-w-sm rounded-2xl bg-white/[0.06] p-5">
            <p className="font-serif text-2xl text-snow">{example.brand}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {example.tags.map((tag, i) => (
                <span key={tag} className="film-pop rounded-full bg-white/10 px-3 py-1 text-xs text-snow" style={{ animationDelay: `${i * 100}ms` }}>{tag}</span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="film-pop size-8 rounded-full" style={{ background: example.color, animationDelay: "300ms" }} />
              <span className="text-sm text-mist">{example.tone}</span>
            </div>
          </div>
        )}
        {step === 2 && (
          <ul className="flex w-full max-w-sm flex-col gap-2">
            {example.plan.map((p, i) => (
              <li key={p.title} className="film-pop flex gap-3 rounded-xl border border-white/[0.08] bg-night-2 p-3 text-sm" style={{ animationDelay: `${i * 120}ms` }}>
                <span className="w-14 shrink-0 text-mist">{p.date}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-snow">{p.title}</span>
                  <span className="block text-xs text-mist">{p.source}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
        {step === 3 && (
          <div className="w-full max-w-xs overflow-hidden rounded-xl bg-white text-[#1d2433] shadow-2xl">
            <div className="h-2" style={{ background: example.color }} />
            <div className="p-4">
              <p className="font-serif text-lg font-semibold leading-tight">{example.blocks[0].text}</p>
              <div className="mt-2 space-y-1.5">
                <div className="h-2 w-full rounded bg-[#e5e8ee]" />
                <div className="h-2 w-5/6 rounded bg-[#e5e8ee]" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="rounded-md px-3 py-1.5 text-xs font-semibold text-white" style={{ background: example.color }}>
                  {example.blocks.find((b) => b.type === "button")?.text}
                </span>
                <span className="film-pop rounded-full bg-gold px-3 py-1 text-xs font-semibold text-night" style={{ animationDelay: "250ms" }}>✓</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
