"use client";

import { useRef } from "react";
import type { Dict } from "@/i18n";

const ICONS = [
  // Redakteur: Feder
  <path key="a" d="M20 4c-6 1-11 6-13 13l-2 3 3-2c7-2 12-7 13-13M7 17l6-6" />,
  // Wächter: Auge
  <g key="b"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></g>,
  // Prüfer: Schild
  <g key="c"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></g>,
  // Listen: Liste
  <g key="d"><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1" /><circle cx="4.5" cy="18" r="1" /></g>,
  // Auswertung: Balken
  <g key="e"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></g>,
];

/** Karussell der KI-Agenten: wischbar, mit Pfeilen und Tastatur bedienbar. */
export function AgentsCarousel({ t }: { t: Dict["agents"] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">{t.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-mist">{t.text}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} aria-label={t.prev} className="flex size-11 items-center justify-center rounded-full border border-white/15 text-snow hover:bg-white/[0.06]">←</button>
          <button onClick={() => scroll(1)} aria-label={t.next} className="flex size-11 items-center justify-center rounded-full bg-gold text-night hover:bg-gold-soft">→</button>
        </div>
      </div>

      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scroll(1);
          if (e.key === "ArrowLeft") scroll(-1);
        }}
        className="-mx-6 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none]"
        aria-label={t.title}
      >
        {t.items.map((a, i) => (
          <article key={a.name} className="flex w-[17.5rem] shrink-0 snap-start flex-col gap-5 rounded-3xl border border-white/[0.08] bg-night-2 p-6 transition-colors hover:border-gold/40 sm:w-[20rem]">
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[i]}
                </svg>
              </span>
              <span className="flex items-center gap-2 text-xs text-mist">
                <span className="agent-pulse size-2 rounded-full bg-emerald-400" style={{ animationDelay: `${i * 200}ms` }} />
                {t.status}
              </span>
            </div>
            <div>
              <p className="text-xs text-gold">{a.role}</p>
              <h3 className="mt-1 font-serif text-2xl text-snow">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{a.text}</p>
            </div>
            <ul className="mt-auto flex flex-col gap-2.5">
              {a.tasks.map((task, j) => (
                <li key={task} className="text-xs text-snow">
                  <div className="mb-1 flex justify-between">
                    <span>{task}</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="agent-bar h-full rounded-full bg-gold" style={{ animationDelay: `${(i * 3 + j) * 280}ms` }} />
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
