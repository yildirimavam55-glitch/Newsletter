"use client";

import { useEffect, useRef, useState } from "react";
import type { Block, BlockType, Dict, Example } from "@/i18n";
import { NewsletterPreview } from "./newsletter-preview";

const SWATCHES = ["#2f5d50", "#1f4fa3", "#8a4b2a", "#b3261e", "#5b3fa0", "#0f766e"];
const STEP_MS = 230;

let counter = 0;
const newId = () => `n${++counter}`;

/** Live-Demo: simulierte Analyse einer Webseite → Markenprofil → Monatsplan → Entwurf im Baukasten. */
export function DemoStudio({ sim, builder, examples }: { sim: Dict["sim"]; builder: Dict["builder"]; examples: Example[] }) {
  const [exampleId, setExampleId] = useState(examples[0].id);
  const example = examples.find((e) => e.id === exampleId)!;
  const [url, setUrl] = useState(example.domain);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [step, setStep] = useState(0);

  const [blocks, setBlocks] = useState<Block[]>(example.blocks);
  const [color, setColor] = useState(example.color);
  const [subject, setSubject] = useState(example.subject);
  const [brand, setBrand] = useState(example.brand);
  const [selected, setSelected] = useState<string | null>(example.blocks[1]?.id ?? null);
  const [mobile, setMobile] = useState(false);
  const builderRef = useRef<HTMLDivElement>(null);

  function chooseExample(ex: Example) {
    setExampleId(ex.id);
    setUrl(ex.domain);
    setPhase("idle");
    setStep(0);
  }

  function loadIntoBuilder(ex: Example) {
    setBlocks(ex.blocks.map((b) => ({ ...b })));
    setColor(ex.color);
    setSubject(ex.subject);
    setBrand(ex.brand);
    setSelected(ex.blocks[1]?.id ?? null);
  }

  useEffect(() => {
    if (phase !== "running") return;
    if (step >= sim.steps.length) {
      const t = setTimeout(() => setPhase("done"), 120);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [phase, step, sim.steps.length]);

  const shownDomain = url.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "") || example.domain;
  const current = blocks.find((b) => b.id === selected) ?? null;

  function update(id: string, text: string) {
    setBlocks((bs) => bs.map((b) => (b.id === id ? { ...b, text } : b)));
  }
  function move(id: string, dir: -1 | 1) {
    setBlocks((bs) => {
      const i = bs.findIndex((b) => b.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= bs.length) return bs;
      const copy = [...bs];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });
  }
  const [dragId, setDragId] = useState<string | null>(null);
  function dropOn(targetId: string) {
    if (!dragId || dragId === targetId) return;
    setBlocks((bs) => {
      const from = bs.findIndex((b) => b.id === dragId);
      const to = bs.findIndex((b) => b.id === targetId);
      if (from < 0 || to < 0) return bs;
      const copy = [...bs];
      const [moved] = copy.splice(from, 1);
      copy.splice(to, 0, moved);
      return copy;
    });
    setDragId(null);
  }
  function remove(id: string) {
    setBlocks((bs) => bs.filter((b) => b.id !== id));
    setSelected(null);
  }
  function add(type: BlockType) {
    const text = type === "button" ? builder.newButton : type === "image" ? builder.newImage : type === "header" ? builder.types.header : builder.newText;
    const block = { id: newId(), type, text };
    setBlocks((bs) => {
      const footer = bs.findIndex((b) => b.type === "footer");
      if (footer < 0) return [...bs, block];
      return [...bs.slice(0, footer), block, ...bs.slice(footer)];
    });
    setSelected(block.id);
  }

  return (
    <div className="flex flex-col gap-24">
      {/* Simulation der Analyse */}
      <div id="demo" className="scroll-mt-24 grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">{sim.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-mist">{sim.text}</p>
          <form
            className="mt-8 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setStep(0);
              setPhase("running");
            }}
          >
            <label className="flex flex-col gap-1.5 text-sm text-mist">
              {sim.urlLabel}
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-snow focus:border-gold"
                inputMode="url"
                autoComplete="off"
              />
            </label>
            <fieldset>
              <legend className="mb-1.5 text-sm text-mist">{sim.industry}</legend>
              <div className="flex flex-wrap gap-2">
                {examples.map((ex) => (
                  <button
                    type="button"
                    key={ex.id}
                    onClick={() => chooseExample(ex)}
                    aria-pressed={ex.id === exampleId}
                    className={`rounded-full border px-4 py-2 text-sm ${ex.id === exampleId ? "border-gold bg-gold/15 text-gold" : "border-white/15 text-snow hover:bg-white/[0.06]"}`}
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <button type="submit" disabled={phase === "running"} className="mt-2 self-start rounded-full bg-gold px-6 py-3 font-semibold text-night hover:bg-gold-soft disabled:opacity-60">
              {phase === "done" ? sim.again : sim.start}
            </button>
          </form>
          <p className="mt-6 text-xs text-mist/80">{sim.note}</p>
        </div>

        <div className="min-h-[26rem] rounded-2xl border border-white/[0.08] bg-night-2 p-6" aria-live="polite">
          {phase === "idle" && (
            <div className="flex h-full min-h-[22rem] flex-col items-center justify-center gap-3 text-center text-mist">
              <svg viewBox="0 0 48 48" className="size-12 text-gold" aria-hidden="true">
                <circle cx="21" cy="21" r="13" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="m31 31 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <p className="font-serif text-xl text-snow">{shownDomain}</p>
              <p className="text-sm">{sim.start}</p>
            </div>
          )}

          {phase === "running" && (
            <ol className="flex flex-col gap-3">
              <p className="mb-2 font-serif text-xl text-snow">{shownDomain}</p>
              {sim.steps.map((s, i) => (
                <li key={s} className={`flex items-center gap-3 text-sm transition-opacity ${i <= step ? "opacity-100" : "opacity-30"}`}>
                  <span className={`flex size-6 items-center justify-center rounded-full text-xs ${i < step ? "bg-gold text-night" : i === step ? "border border-gold text-gold" : "border border-white/20 text-mist"}`}>
                    {i < step ? "✓" : i + 1}
                  </span>
                  <span className={i <= step ? "text-snow" : "text-mist"}>{s}</span>
                  {i === step && <span className="film-scan ml-1 size-1.5 rounded-full bg-gold" aria-hidden="true" />}
                </li>
              ))}
              <li className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
                {example.tags.slice(0, Math.max(0, step - 1)).map((tag) => (
                  <span key={tag} className="film-pop rounded-full bg-white/[0.07] px-3 py-1 text-xs text-snow">{tag}</span>
                ))}
                {step >= 3 && (
                  <span className="film-pop flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1 text-xs text-snow">
                    <span className="size-2.5 rounded-full" style={{ background: example.color }} />
                    {example.color}
                  </span>
                )}
              </li>
            </ol>
          )}

          {phase === "done" && (
            <div className="film-frame flex flex-col gap-6">
              <div>
                <p className="text-xs text-gold">{sim.profile}</p>
                <p className="mt-1 font-serif text-2xl text-snow">{example.brand}</p>
                <p className="text-sm text-mist">{shownDomain}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {example.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs text-snow">{t}</span>
                  ))}
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-white/[0.04] p-3">
                    <dt className="text-xs text-mist">{sim.tone}</dt>
                    <dd className="mt-0.5 text-snow">{example.tone}</dd>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] p-3">
                    <dt className="text-xs text-mist">{sim.color}</dt>
                    <dd className="mt-1 flex items-center gap-2 text-snow">
                      <span className="size-4 rounded-full" style={{ background: example.color }} />
                      {example.color}
                    </dd>
                  </div>
                </dl>
              </div>
              <div>
                <p className="text-xs text-gold">{sim.plan}</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {example.plan.map((p, i) => (
                    <li key={p.title} className="film-pop flex gap-3 rounded-xl border border-white/[0.07] bg-night-3/60 p-3 text-sm" style={{ animationDelay: `${i * 120}ms` }}>
                      <span className="w-14 shrink-0 text-xs text-mist">{p.date}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-snow">{p.title}</span>
                        <span className="block text-xs text-mist">{p.source}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => {
                  loadIntoBuilder(example);
                  builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="self-start rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-night hover:bg-gold-soft"
              >
                {sim.open}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Baukasten */}
      <div ref={builderRef} id="baukasten" className="scroll-mt-24">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">{builder.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-mist">{builder.text}</p>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="flex min-w-0 flex-col gap-5 rounded-2xl border border-white/[0.08] bg-night-2 p-5 text-sm">
            <label className="flex flex-col gap-1.5 text-mist">
              {builder.subject}
              <input value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-base text-snow focus:border-gold" />
            </label>

            <div>
              <p className="mb-2 text-mist">{builder.blocks}</p>
              <ul className="flex flex-col gap-1">
                {blocks.map((b) => (
                  <li
                    key={b.id}
                    draggable
                    onDragStart={() => setDragId(b.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => dropOn(b.id)}
                    onDragEnd={() => setDragId(null)}
                    className={`flex items-center gap-1 rounded-lg ${dragId === b.id ? "opacity-40" : ""}`}
                  >
                    <span className="cursor-grab select-none px-1 text-mist" aria-hidden="true">⋮⋮</span>
                    <button
                      onClick={() => setSelected(b.id)}
                      aria-pressed={selected === b.id}
                      className={`min-w-0 flex-1 truncate rounded-lg px-2 py-2 text-left ${selected === b.id ? "bg-gold/15 text-gold" : "text-snow hover:bg-white/[0.05]"}`}
                    >
                      <span className="text-mist">{builder.types[b.type]}:</span> {b.text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {current && (
              <div className="flex flex-col gap-2 rounded-xl bg-white/[0.04] p-3">
                <label className="flex flex-col gap-1.5 text-mist">
                  {builder.edit}
                  <textarea
                    value={current.text}
                    onChange={(e) => update(current.id, e.target.value)}
                    rows={current.type === "text" ? 5 : 2}
                    className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-base text-snow focus:border-gold"
                  />
                </label>
                <div className="flex gap-2 text-xs">
                  <button onClick={() => move(current.id, -1)} className="rounded-md border border-white/15 px-2.5 py-1.5 text-snow hover:bg-white/[0.06]">{builder.up}</button>
                  <button onClick={() => move(current.id, 1)} className="rounded-md border border-white/15 px-2.5 py-1.5 text-snow hover:bg-white/[0.06]">{builder.down}</button>
                  <button onClick={() => remove(current.id)} className="ml-auto rounded-md px-2.5 py-1.5 text-red-300 hover:bg-red-500/10">{builder.remove}</button>
                </div>
              </div>
            )}

            <div>
              <p className="mb-2 text-mist">{builder.add}</p>
              <div className="flex flex-wrap gap-1.5">
                {(["header", "text", "image", "button"] as BlockType[]).map((t) => (
                  <button key={t} onClick={() => add(t)} className="rounded-md border border-white/15 px-2.5 py-1.5 text-xs text-snow hover:bg-white/[0.06]">
                    + {builder.types[t]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-mist">{builder.color}</p>
              <div className="flex flex-wrap gap-2">
                {SWATCHES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    aria-label={c}
                    aria-pressed={color === c}
                    className={`size-8 rounded-full ring-offset-2 ring-offset-night-2 ${color === c ? "ring-2 ring-gold" : ""}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
          </aside>

          <div className="min-w-0 rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_0%,#1c2a4d,#0b1224_75%)] p-4 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-white/15 p-1 text-xs" role="group">
                {[
                  [false, builder.desktop],
                  [true, builder.mobile],
                ].map(([m, label]) => (
                  <button
                    key={String(label)}
                    onClick={() => setMobile(m as boolean)}
                    aria-pressed={mobile === m}
                    className={`rounded-full px-3 py-1.5 ${mobile === m ? "bg-gold text-night" : "text-snow"}`}
                  >
                    {label as string}
                  </button>
                ))}
              </div>
              <p className="text-xs text-mist">{builder.note}</p>
            </div>
            <NewsletterPreview
              blocks={blocks}
              color={color}
              brand={brand}
              subject={subject}
              unsubscribeLabel={builder.unsubscribe}
              narrow={mobile}
              selectedId={selected}
              onSelect={setSelected}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
