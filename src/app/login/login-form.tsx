"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(
    params.get("mode") === "signup" ? "signup" : "login",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(
    params.get("error") === "link"
      ? "Der Bestätigungslink ist ungültig oder abgelaufen. Bitte melde dich an oder registriere dich erneut."
      : null,
  );
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/app` },
      });
      setMessage(
        error ? error.message : "Fast geschafft: Bitte bestätige deine E-Mail-Adresse.",
      );
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage("Anmeldung fehlgeschlagen. Bitte prüfe E-Mail und Passwort.");
      else {
        const next = params.get("next") ?? "/app";
        router.replace(next.startsWith("/") && !next.startsWith("//") ? next : "/app");
      }
    }
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">
        {mode === "signup" ? "Konto erstellen" : "Anmelden"}
      </h1>
      <label className="flex flex-col gap-1 text-sm">
        E-Mail
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Passwort
        <input
          type="password"
          required
          minLength={12}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-900"
      >
        {busy ? "Bitte warten…" : mode === "signup" ? "Registrieren" : "Anmelden"}
      </button>
      {mode === "signup" && (
        <p className="text-xs text-zinc-500">
          Mit der Registrierung akzeptierst du AGB und Auftragsverarbeitungsvertrag (AVV).
        </p>
      )}
      {message && <p className="text-sm text-zinc-700 dark:text-zinc-300">{message}</p>}
      <button
        type="button"
        onClick={() => setMode(mode === "signup" ? "login" : "signup")}
        className="text-sm text-zinc-600 underline dark:text-zinc-400"
      >
        {mode === "signup" ? "Schon ein Konto? Anmelden" : "Noch kein Konto? Registrieren"}
      </button>
    </form>
  );
}
