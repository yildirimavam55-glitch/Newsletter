"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import type { Dict } from "@/i18n";

/** E-Mail-Feld mit Start-Button: führt direkt in die Registrierung, E-Mail vorausgefüllt.
 *  Hier wird nichts gespeichert oder versendet. */
export function SignupCta({ t, lang, size = "md" }: { t: Dict["signup"]; lang: string; size?: "md" | "lg" }) {
  const router = useRouter();
  const id = useId();
  const [email, setEmail] = useState("");
  const big = size === "lg";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/login?mode=signup&lang=${lang}&email=${encodeURIComponent(email.trim())}`);
      }}
      className={`flex w-full flex-col gap-2 sm:flex-row ${big ? "max-w-xl" : "max-w-lg"}`}
    >
      <label htmlFor={id} className="sr-only">{t.label}</label>
      <input
        id={id}
        type="email"
        required
        autoComplete="email"
        placeholder={t.placeholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 text-base text-snow placeholder:text-mist/70 focus:border-gold ${big ? "py-4" : "py-3"}`}
      />
      <button type="submit" className={`shrink-0 rounded-full bg-gold px-6 font-semibold text-night hover:bg-gold-soft ${big ? "py-4 text-base" : "py-3"}`}>
        {t.button}
      </button>
    </form>
  );
}
