"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/** Kurzfilm aus schnell wechselnden Bildern: Webseite → KI → Plan → Newsletter → sicher versendet.
 *  Kein Video-Download, kein Drittanbieter: alles reines HTML/CSS. Pausierbar, respektiert reduzierte Bewegung. */

const DURATION = 2200;

type Frame = { caption: string; render: () => React.ReactNode };

const FRAMES: Frame[] = [
  {
    caption: "Du gibst deine Webseite an.",
    render: () => (
      <div className="w-full max-w-sm rounded-lg bg-white text-ink shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="ml-2 rounded bg-paper px-2 py-0.5 text-[11px] text-ink-soft">cafe-lindner.de</span>
        </div>
        <div className="space-y-2 p-4">
          <div className="h-3 w-2/3 rounded bg-ink/80" />
          <div className="h-2 w-full rounded bg-line" />
          <div className="h-2 w-5/6 rounded bg-line" />
          <div className="film-scan relative h-2 w-3/4 rounded bg-gold" />
          <div className="h-2 w-4/6 rounded bg-line" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-12 rounded bg-paper" />
            <div className="h-12 rounded bg-paper" />
            <div className="h-12 rounded bg-paper" />
          </div>
        </div>
      </div>
    ),
  },
  {
    caption: "Die KI versteht Angebot, Tonfall und Farben.",
    render: () => (
      <div className="flex max-w-sm flex-wrap justify-center gap-2">
        {["Café & Frühstück", "Herzlich, per Du", "Familienbetrieb", "Saisonale Kuchen", "Farben: Grün, Creme", "Hannover-List"].map((t, i) => (
          <span
            key={t}
            className="film-pop rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm text-white"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {t}
          </span>
        ))}
      </div>
    ),
  },
  {
    caption: "Jeden Monat liegen fertige Vorschläge im Plan.",
    render: () => (
      <div className="grid w-full max-w-sm grid-cols-7 gap-1">
        {Array.from({ length: 28 }, (_, i) => {
          const hit = i === 3 || i === 12 || i === 19;
          return (
            <div
              key={i}
              className={`aspect-square rounded-sm text-[10px] ${hit ? "film-pop bg-gold text-ink" : "bg-white/10 text-white/50"} flex items-start p-1`}
              style={hit ? { animationDelay: `${i * 15}ms` } : undefined}
            >
              {i + 1}
            </div>
          );
        })}
      </div>
    ),
  },
  {
    caption: "Ein Klick: Der Entwurf steht im Baukasten.",
    render: () => (
      <div className="w-full max-w-xs overflow-hidden rounded-lg bg-white text-ink shadow-2xl">
        <div className="h-16 bg-[#2f5d50]" />
        <div className="space-y-2 p-4">
          <p className="font-display text-lg font-bold leading-tight">Adventsfrühstück: Jetzt Tisch sichern</p>
          <div className="h-2 w-full rounded bg-line" />
          <div className="h-2 w-5/6 rounded bg-line" />
          <div className="mt-3 inline-block rounded bg-[#2f5d50] px-3 py-1.5 text-xs font-medium text-white">Tisch reservieren</div>
        </div>
      </div>
    ),
  },
  {
    caption: "Du gibst frei. Wir versenden sicher aus Frankfurt.",
    render: () => (
      <div className="flex flex-col items-center gap-4 text-white">
        <svg viewBox="0 0 64 72" className="film-pop h-24 w-24" aria-hidden="true">
          <path d="M32 2 6 12v20c0 17 11 31 26 38 15-7 26-21 26-38V12L32 2z" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="m20 36 8 8 16-17" fill="none" stroke="var(--color-gold)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="flex flex-wrap justify-center gap-2 text-sm">
          <span className="rounded-full bg-white/10 px-3 py-1">Double-Opt-in</span>
          <span className="rounded-full bg-white/10 px-3 py-1">Server in Frankfurt</span>
          <span className="rounded-full bg-white/10 px-3 py-1">AVV inklusive</span>
        </div>
      </div>
    ),
  },
];

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getReducedMotion() {
  return window.matchMedia(MOTION_QUERY).matches;
}

export function ExplainerFilm() {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const [choice, setChoice] = useState<boolean | null>(null); // null = Systemvorgabe
  const playing = choice ?? !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % FRAMES.length), DURATION);
    return () => clearTimeout(t);
  }, [index, playing]);

  const frame = FRAMES[index];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-1.5" aria-hidden="true">
        {FRAMES.map((_, i) => (
          <button
            key={i}
            tabIndex={-1}
            onClick={() => setIndex(i)}
            className="h-1 flex-1 overflow-hidden rounded-full bg-white/20"
          >
            <span
              key={`${i}-${index}-${playing}`}
              className={`block h-full bg-gold ${i < index ? "w-full" : i === index && playing ? "film-progress" : i === index ? "w-full" : "w-0"}`}
              style={{ animationDuration: `${DURATION}ms` }}
            />
          </button>
        ))}
      </div>

      <div
        className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_30%_20%,#1c2a4d,#0b1224_70%)] border border-white/[0.06] p-6"
        aria-live="polite"
      >
        <div key={index} className="film-frame flex w-full justify-center">
          {frame.render()}
        </div>
        <span className="absolute bottom-3 right-4 text-xs text-white/50">
          {index + 1} / {FRAMES.length}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-lg text-snow">{frame.caption}</p>
        <button
          onClick={() => setChoice(!playing)}
          className="shrink-0 rounded-full border border-white/30 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          {playing ? "Pause" : "Abspielen"}
        </button>
      </div>
    </div>
  );
}
