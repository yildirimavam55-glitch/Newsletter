"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";

/** E-Mail-Feld mit Start-Button: führt direkt in die Registrierung, E-Mail vorausgefüllt.
 *  Es wird hier nichts gespeichert oder versendet. */
export function SignupCta({ size = "md" }: { size?: "md" | "lg" }) {
  const router = useRouter();
  const id = useId();
  const [email, setEmail] = useState("");
  const big = size === "lg";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/login?mode=signup&email=${encodeURIComponent(email.trim())}`);
      }}
      className={`flex w-full flex-col gap-2 sm:flex-row ${big ? "max-w-xl" : "max-w-lg"}`}
    >
      <label htmlFor={id} className="sr-only">Deine geschäftliche E-Mail-Adresse</label>
      <input
        id={id}
        type="email"
        required
        autoComplete="email"
        placeholder="name@deine-firma.de"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 text-base text-snow placeholder:text-mist/70 focus:border-gold ${big ? "py-4" : "py-3"}`}
      />
      <button
        type="submit"
        className={`shrink-0 rounded-full bg-gold px-6 font-semibold text-night hover:bg-gold-soft ${big ? "py-4 text-base" : "py-3"}`}
      >
        14 Tage kostenlos testen
      </button>
    </form>
  );
}
