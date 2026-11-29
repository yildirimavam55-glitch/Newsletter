import type { Block } from "@/i18n";

/** Darstellung eines Newsletters, wie er im Postfach aussieht.
 *  Bilder sind gezeichnete Platzhalter (keine externen Bilder, CSP-konform). */
export function NewsletterPreview({
  blocks,
  color,
  brand,
  subject,
  unsubscribeLabel,
  narrow = false,
  selectedId,
  onSelect,
}: {
  blocks: Block[];
  color: string;
  brand: string;
  subject?: string;
  unsubscribeLabel: string;
  narrow?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}) {
  const interactive = Boolean(onSelect);

  return (
    <div className={`mx-auto overflow-hidden rounded-xl bg-white text-[#1d2433] shadow-2xl transition-[max-width] duration-300 ${narrow ? "max-w-[22rem]" : "max-w-[36rem]"}`}>
      {subject && (
        <div className="border-b border-black/10 bg-[#f6f7f9] px-4 py-2.5 text-xs text-[#5b6476]">
          <span className="font-semibold text-[#1d2433]">{brand}</span> · {subject}
        </div>
      )}
      <div className="h-2" style={{ background: color }} />
      <div className={narrow ? "px-5 py-6" : "px-8 py-8"}>
        {blocks.map((b) => {
          const selected = selectedId === b.id;
          const wrap = `relative rounded-md ${interactive ? `cursor-pointer outline-2 outline-offset-4 ${selected ? "outline-solid outline-[#d4b26a]" : "outline-dashed outline-transparent hover:outline-black/25"}` : ""}`;
          const props = interactive
            ? { role: "button", tabIndex: 0, onClick: () => onSelect!(b.id), onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && onSelect!(b.id), "aria-pressed": selected }
            : {};
          switch (b.type) {
            case "header":
              return (
                <div key={b.id} className={`${wrap} mb-4`} {...props}>
                  <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color }}>{brand}</p>
                  <h3 className={`mt-1 font-serif font-semibold leading-tight ${narrow ? "text-2xl" : "text-[1.9rem]"}`}>{b.text}</h3>
                </div>
              );
            case "text":
              return (
                <p key={b.id} className={`${wrap} mb-5 text-[15px] leading-relaxed text-[#3a4357]`} {...props}>
                  {b.text}
                </p>
              );
            case "image":
              return (
                <figure key={b.id} className={`${wrap} mb-5`} {...props}>
                  <svg viewBox="0 0 400 180" className="block w-full rounded-lg" role="img" aria-label={b.text}>
                    <defs>
                      <linearGradient id={`g-${b.id}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor={color} stopOpacity="0.95" />
                        <stop offset="1" stopColor={color} stopOpacity="0.55" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="180" fill={`url(#g-${b.id})`} />
                    <circle cx="320" cy="50" r="28" fill="#fff" opacity="0.25" />
                    <path d="M0 140 Q100 90 200 130 T400 120 V180 H0Z" fill="#fff" opacity="0.18" />
                    <path d="M0 160 Q120 120 240 155 T400 150 V180 H0Z" fill="#fff" opacity="0.22" />
                  </svg>
                  <figcaption className="mt-1.5 text-xs text-[#8a93a5]">{b.text}</figcaption>
                </figure>
              );
            case "button":
              return (
                <div key={b.id} className={`${wrap} mb-6`} {...props}>
                  <span className="inline-block rounded-md px-5 py-3 text-sm font-semibold text-white" style={{ background: color }}>
                    {b.text}
                  </span>
                </div>
              );
            case "footer":
              return (
                <div key={b.id} className={`${wrap} mt-2 border-t border-black/10 pt-4 text-xs text-[#8a93a5]`} {...props}>
                  <p>{b.text}</p>
                  <p className="mt-1 underline">{unsubscribeLabel}</p>
                </div>
              );
          }
        })}
      </div>
    </div>
  );
}
