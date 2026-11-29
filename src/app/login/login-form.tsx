"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Step = "credentials" | "code" | "signup-sent";

const input =
  "rounded-lg border border-zinc-300 px-3 py-2.5 text-base dark:border-zinc-700 dark:bg-zinc-900";

function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/app";
}

const NOTICES: Record<string, string> = {
  link: "Der Bestätigungslink ist ungültig oder abgelaufen. Bitte registriere dich erneut oder melde dich an.",
  confirmed: "Deine E-Mail-Adresse ist bestätigt. Melde dich jetzt an.",
  reauth: "Bitte melde dich erneut an, um deine Sitzung mit dem E-Mail-Code abzusichern.",
};

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(params.get("mode") === "signup" ? "signup" : "login");
  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(NOTICES[params.get("notice") ?? params.get("error") ?? ""] ?? null);
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function sendCode() {
    const supabase = createClient();
    const next = safeNext(params.get("next"));
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      setMessage("Der Code konnte nicht gesendet werden. Bitte versuche es in einer Minute erneut.");
      return false;
    }
    setCooldown(60);
    return true;
  }

  async function onCredentials(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      // Gleiche Antwort für neue und bestehende Adressen: verrät nicht, wer Kunde ist
      if (error && !/registered/i.test(error.message)) setMessage(error.message);
      else setStep("signup-sent");
      setBusy(false);
      return;
    }

    // Schritt 1: Passwort prüfen
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      setMessage("Anmeldung fehlgeschlagen. Bitte prüfe E-Mail und Passwort.");
      setBusy(false);
      return;
    }
    // Passwortprüfung protokollieren (Voraussetzung für den zweiten Faktor)
    const { error: checkError } = await supabase
      .from("auth_password_checks")
      .insert({ user_id: data.user.id });
    if (checkError) {
      setMessage("Anmeldung konnte nicht abgesichert werden. Bitte versuche es erneut.");
      await supabase.auth.signOut();
      setBusy(false);
      return;
    }
    // Schritt 2: Code per E-Mail
    if (await sendCode()) setStep("code");
    setBusy(false);
  }

  async function onCode(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({ email, token: code.trim(), type: "email" });
    if (error) {
      setMessage("Der Code ist falsch oder abgelaufen.");
      setBusy(false);
      return;
    }
    router.replace(safeNext(params.get("next")));
  }

  if (step === "signup-sent") {
    return (
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold">Fast geschafft</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Wir haben dir eine E-Mail an <strong>{email}</strong> geschickt. Bestätige darin deine Adresse und melde dich danach an.
          Deine 14-tägige Testphase startet, sobald du deine Firma anlegst.
        </p>
      </div>
    );
  }

  if (step === "code") {
    return (
      <form onSubmit={onCode} className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">Anmeldung bestätigen</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Wir haben dir eine E-Mail an <strong>{email}</strong> geschickt. Klicke auf den Link darin, in diesem Browser,
          oder gib den Code aus der E-Mail hier ein. Beides ist nur wenige Minuten gültig.
        </p>
        <label className="flex flex-col gap-1 text-sm">
          Code aus der E-Mail (falls vorhanden)
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            pattern="[0-9]{6,10}"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className={`${input} tracking-[0.3em]`}
          />
        </label>
        <button type="submit" disabled={busy} className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-900">
          {busy ? "Prüfe…" : "Anmelden"}
        </button>
        <button
          type="button"
          disabled={cooldown > 0}
          onClick={() => sendCode()}
          className="text-sm text-zinc-600 underline disabled:no-underline disabled:opacity-60 dark:text-zinc-400"
        >
          {cooldown > 0 ? `Neuen Code in ${cooldown} s anfordern` : "Neuen Code senden"}
        </button>
        {message && <p className="text-sm text-red-600">{message}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={onCredentials} className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">{mode === "signup" ? "14 Tage kostenlos testen" : "Anmelden"}</h1>
      {mode === "signup" && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Alle Pro-Funktionen, keine Kreditkarte nötig.</p>
      )}
      <label className="flex flex-col gap-1 text-sm">
        E-Mail
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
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
          className={input}
        />
        {mode === "signup" && <span className="text-xs text-zinc-500">Mindestens 12 Zeichen.</span>}
      </label>
      <button type="submit" disabled={busy} className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-900">
        {busy ? "Bitte warten…" : mode === "signup" ? "Konto erstellen" : "Weiter"}
      </button>
      {mode === "login" && (
        <p className="text-xs text-zinc-500">Zum Schutz deines Kontos schicken wir dir danach einen Code per E-Mail.</p>
      )}
      {message && <p className="text-sm text-zinc-700 dark:text-zinc-300">{message}</p>}
      <button
        type="button"
        onClick={() => {
          setMode(mode === "signup" ? "login" : "signup");
          setMessage(null);
        }}
        className="text-sm text-zinc-600 underline dark:text-zinc-400"
      >
        {mode === "signup" ? "Schon ein Konto? Anmelden" : "Noch kein Konto? 14 Tage testen"}
      </button>
    </form>
  );
}
