"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Dict, Example } from "@/i18n";

/** Live-Hero: läuft automatisch durch alle Branchen.
 *  Webseite tippen → scannen → Markenprofil → Monatsplan → Newsletter setzt sich zusammen. */

const TIMELINE = { type: 650, scan: 1300, profile: 2100, plan: 2900, draft: 3700, done: 4900, next: 6400 };
type Phase = "type" | "scan" | "profile" | "plan" | "draft" | "done";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function phaseAt(ms: number): Phase {
  if (ms < TIMELINE.type) return "type";
  if (ms < TIMELINE.scan) return "scan";
  if (ms < TIMELINE.profile) return "profile";
  if (ms < TIMELINE.plan) return "plan";
  if (ms < TIMELINE.draft) return "draft";
  return "done";
}

const ORDER: Phase[] = ["type", "scan", "profile", "plan", "draft", "done"];
const reached = (current: Phase, target: Phase) => ORDER.indexOf(current) >= ORDER.indexOf(target);

export function HeroLive({ t, examples }: { t: Dict["live"]; examples: Example[] }) {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(MOTION_QUERY).matches, () => false);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const ms = now - start;
      if (ms >= TIMELINE.next) {
        setIndex((i) => (i + 1) % examples.length);
        setElapsed(0);
        return;
      }
      setElapsed(ms);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, reduced, examples.length]);

  const ex = examples[index];
  const phase: Phase = reduced ? "done" : phaseAt(elapsed);
  const typed = reduced ? ex.domain : ex.domain.slice(0, Math.ceil((Math.min(elapsed, TIMELINE.type) / TIMELINE.type) * ex.domain.length));
  const status =
    phase === "type" ? t.typing : phase === "scan" ? t.scanning : phase === "profile" ? t.found : phase === "plan" ? t.plan : t.draft;
  const draftBlocks = phase === "done" ? 5 : phase === "draft" ? Math.min(5, 1 + Math.floor(((elapsed - TIMELINE.plan) / (TIMELINE.draft - TIMELINE.plan)) * 4)) : 0;

  return (
    <figure className="relative" aria-label={t.caption}>
      <div className="gold-edge overflow-hidden rounded-3xl bg-night-2">
        {/* Adresszeile */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm">
            <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-gold" aria-hidden="true"><path d="M5 7V5a3 3 0 0 1 6 0v2M4 7h8v6H4z" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            <span className="truncate text-snow">{typed}</span>
            {phase === "type" && <span className="h-4 w-px animate-pulse bg-snow" />}
          </div>
          <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${phase === "done" ? "bg-gold text-night" : "bg-gold/15 text-gold"}`}>
            {status}
          </span>
        </div>

        <div className="grid min-h-[22rem] grid-cols-[minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:p-5">
          {/* Links: Analyse */}
          <div className="relative flex min-w-0 flex-col gap-4">
            {phase === "scan" && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <div className="scan-beam h-1/4 w-full bg-gradient-to-b from-transparent via-gold/25 to-transparent" />
              </div>
            )}
            <div>
              <p className="font-serif text-xl text-snow">{ex.brand}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ex.tags.map((tag, i) => (
                  <span
                    key={`${ex.id}-${tag}`}
                    className={`rounded-full bg-white/[0.07] px-2.5 py-1 text-[11px] text-snow transition-all duration-300 ${reached(phase, "profile") ? "opacity-100" : "translate-y-1 opacity-0"}`}
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    {tag}
                  </span>
                ))}
                <span
                  className={`flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2.5 py-1 text-[11px] text-snow transition-all duration-300 ${reached(phase, "profile") ? "opacity-100" : "translate-y-1 opacity-0"}`}
                  style={{ transitionDelay: "270ms" }}
                >
                  <span className="size-2.5 rounded-full" style={{ background: ex.color }} />
                  {ex.tone}
                </span>
              </div>
            </div>
            <ul className="flex flex-col gap-2">
              {ex.plan.map((p, i) => (
                <li
                  key={`${ex.id}-${p.title}`}
                  className={`flex gap-3 rounded-xl border border-white/[0.07] bg-night-3/60 p-2.5 text-xs transition-all duration-300 ${reached(phase, "plan") ? "opacity-100" : "translate-x-2 opacity-0"}`}
                  style={{ transitionDelay: `${i * 110}ms` }}
                >
                  <span className="w-11 shrink-0 text-mist">{p.date}</span>
                  <span className="min-w-0 flex-1 truncate text-snow">{p.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rechts: Newsletter setzt sich zusammen */}
          <div className="min-w-0 overflow-hidden rounded-xl bg-white p-4 text-[#1d2433]">
            <div className={`h-1.5 rounded-full transition-all duration-500 ${draftBlocks >= 1 ? "w-full" : "w-0"}`} style={{ background: ex.color }} />
            <p className={`mt-3 font-serif text-lg font-semibold leading-tight transition-all duration-300 ${draftBlocks >= 1 ? "opacity-100" : "opacity-0"}`}>
              {ex.blocks[0].text}
            </p>
            <div className={`mt-3 space-y-1.5 transition-all duration-300 ${draftBlocks >= 2 ? "opacity-100" : "opacity-0"}`}>
              <div className="h-2 w-full rounded bg-[#e5e8ee]" />
              <div className="h-2 w-11/12 rounded bg-[#e5e8ee]" />
              <div className="h-2 w-4/5 rounded bg-[#e5e8ee]" />
            </div>
            <div
              className={`mt-3 h-20 rounded-lg transition-all duration-300 ${draftBlocks >= 3 ? "opacity-100" : "scale-95 opacity-0"}`}
              style={{ background: `linear-gradient(135deg, ${ex.color}, ${ex.color}88)` }}
            />
            <span
              className={`mt-3 inline-block rounded-md px-3 py-1.5 text-xs font-semibold text-white transition-all duration-300 ${draftBlocks >= 4 ? "opacity-100" : "opacity-0"}`}
              style={{ background: ex.color }}
            >
              {ex.blocks.find((b) => b.type === "button")?.text}
            </span>
            <p className={`mt-3 border-t border-black/10 pt-2 text-[10px] text-[#8a93a5] transition-all duration-300 ${draftBlocks >= 5 ? "opacity-100" : "opacity-0"}`}>
              {ex.blocks.find((b) => b.type === "footer")?.text}
            </p>
          </div>
        </div>

        {/* Fortschritt + Branchen */}
        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3 sm:px-5">
          <div className="flex gap-1.5" aria-hidden="true">
            {examples.map((e, i) => (
              <button
                key={e.id}
                tabIndex={-1}
                onClick={() => {
                  setIndex(i);
                  setElapsed(0);
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${i === index ? "bg-white/15 text-snow" : "text-mist hover:text-snow"}`}
              >
                {e.label}
              </button>
            ))}
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${phase === "done" ? "bg-gold text-night" : "bg-white/[0.06] text-mist"}`}>{t.approve}</span>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-mist/70">{t.caption}</figcaption>
    </figure>
  );
}
