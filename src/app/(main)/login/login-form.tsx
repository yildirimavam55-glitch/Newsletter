"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isLocale, type Locale } from "@/i18n/config";

type Step = "credentials" | "code" | "signup-sent";

const input = "rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-snow focus:border-gold";

function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/app";
}

const T = {
  de: {
    notices: {
      link: "Der Bestätigungslink ist ungültig oder abgelaufen. Bitte registriere dich erneut oder melde dich an.",
      confirmed: "Deine E-Mail-Adresse ist bestätigt. Melde dich jetzt an.",
      reauth: "Bitte melde dich erneut an, um deine Sitzung per E-Mail abzusichern.",
    } as Record<string, string>,
    codeSendFailed: "Die E-Mail konnte nicht gesendet werden. Bitte versuche es in einer Minute erneut.",
    loginFailed: "Anmeldung fehlgeschlagen. Bitte prüfe E-Mail und Passwort.",
    secureFailed: "Anmeldung konnte nicht abgesichert werden. Bitte versuche es erneut.",
    codeWrong: "Der Code ist falsch oder abgelaufen.",
    sentTitle: "Fast geschafft",
    sentText: (e: string) => `Wir haben dir eine E-Mail an ${e} geschickt. Bestätige darin deine Adresse und melde dich danach an. Deine 14-tägige Testphase startet, sobald du deine Firma anlegst.`,
    confirmTitle: "Anmeldung bestätigen",
    confirmText: (e: string) => `Wir haben dir eine E-Mail an ${e} geschickt. Klicke auf den Link darin (in diesem Browser) oder gib den Code aus der E-Mail hier ein. Beides ist nur wenige Minuten gültig.`,
    codeLabel: "Code aus der E-Mail (falls vorhanden)",
    checking: "Prüfe…",
    login: "Anmelden",
    resendIn: (s: number) => `Neue E-Mail in ${s} s`,
    resend: "Neue E-Mail senden",
    signupTitle: "14 Tage kostenlos testen",
    signupSub: "Alle Professional-Funktionen, keine Kreditkarte nötig.",
    email: "E-Mail",
    password: "Passwort",
    minChars: "Mindestens 12 Zeichen.",
    wait: "Bitte warten…",
    create: "Konto erstellen",
    next: "Weiter",
    protect: "Zum Schutz deines Kontos bestätigst du die Anmeldung danach per E-Mail.",
    toLogin: "Schon ein Konto? Anmelden",
    toSignup: "Noch kein Konto? 14 Tage testen",
  },
  en: {
    notices: {
      link: "The confirmation link is invalid or has expired. Please sign up again or log in.",
      confirmed: "Your email address is confirmed. Please log in now.",
      reauth: "Please log in again to secure your session by email.",
    } as Record<string, string>,
    codeSendFailed: "We couldn’t send the email. Please try again in a minute.",
    loginFailed: "Login failed. Please check your email and password.",
    secureFailed: "We couldn’t secure your login. Please try again.",
    codeWrong: "The code is wrong or has expired.",
    sentTitle: "Almost there",
    sentText: (e: string) => `We sent an email to ${e}. Confirm your address there, then log in. Your 14-day trial starts when you create your company.`,
    confirmTitle: "Confirm your login",
    confirmText: (e: string) => `We sent an email to ${e}. Click the link in it (in this browser) or enter the code from the email here. Both are only valid for a few minutes.`,
    codeLabel: "Code from the email (if included)",
    checking: "Checking…",
    login: "Log in",
    resendIn: (s: number) => `New email in ${s} s`,
    resend: "Send a new email",
    signupTitle: "Start your 14-day free trial",
    signupSub: "All Professional features, no credit card needed.",
    email: "Email",
    password: "Password",
    minChars: "At least 12 characters.",
    wait: "Please wait…",
    create: "Create account",
    next: "Continue",
    protect: "To protect your account, you’ll confirm the login by email next.",
    toLogin: "Already have an account? Log in",
    toSignup: "No account yet? Try 14 days free",
  },
  tr: {
    notices: {
      link: "Onay bağlantısı geçersiz ya da süresi dolmuş. Lütfen yeniden kaydolun veya giriş yapın.",
      confirmed: "E-posta adresiniz onaylandı. Şimdi giriş yapın.",
      reauth: "Oturumunuzu e-postayla güvenceye almak için lütfen yeniden giriş yapın.",
    } as Record<string, string>,
    codeSendFailed: "E-posta gönderilemedi. Lütfen bir dakika sonra tekrar deneyin.",
    loginFailed: "Giriş başarısız. Lütfen e-posta ve şifrenizi kontrol edin.",
    secureFailed: "Giriş güvenceye alınamadı. Lütfen tekrar deneyin.",
    codeWrong: "Kod yanlış ya da süresi dolmuş.",
    sentTitle: "Neredeyse tamam",
    sentText: (e: string) => `${e} adresine bir e-posta gönderdik. Oradan adresinizi onaylayın, ardından giriş yapın. 14 günlük denemeniz firmanızı oluşturduğunuzda başlar.`,
    confirmTitle: "Girişi onaylayın",
    confirmText: (e: string) => `${e} adresine bir e-posta gönderdik. İçindeki bağlantıya (bu tarayıcıda) tıklayın veya e-postadaki kodu buraya girin. İkisi de yalnızca birkaç dakika geçerlidir.`,
    codeLabel: "E-postadaki kod (varsa)",
    checking: "Kontrol ediliyor…",
    login: "Giriş yap",
    resendIn: (s: number) => `${s} sn sonra yeni e-posta`,
    resend: "Yeni e-posta gönder",
    signupTitle: "14 gün ücretsiz dene",
    signupSub: "Tüm Professional özellikleri, kredi kartı gerekmez.",
    email: "E-posta",
    password: "Şifre",
    minChars: "En az 12 karakter.",
    wait: "Lütfen bekleyin…",
    create: "Hesap oluştur",
    next: "Devam",
    protect: "Hesabınızı korumak için girişi ardından e-postayla onaylarsınız.",
    toLogin: "Hesabınız var mı? Giriş yapın",
    toSignup: "Hesabınız yok mu? 14 gün ücretsiz deneyin",
  },
} satisfies Record<Locale, unknown>;

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const langParam = params.get("lang") ?? "";
  const lang: Locale = isLocale(langParam) ? langParam : "de";
  const t = T[lang];

  const [mode, setMode] = useState<"login" | "signup">(params.get("mode") === "signup" ? "signup" : "login");
  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(t.notices[params.get("notice") ?? params.get("error") ?? ""] ?? null);
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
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
      setMessage(t.codeSendFailed);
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
        options: { emailRedirectTo: `${window.location.origin}/auth/callback`, data: { locale: lang } },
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
      setMessage(t.loginFailed);
      setBusy(false);
      return;
    }
    // Passwortprüfung protokollieren (Voraussetzung für den zweiten Faktor)
    const { error: checkError } = await supabase.from("auth_password_checks").insert({ user_id: data.user.id });
    if (checkError) {
      setMessage(t.secureFailed);
      await supabase.auth.signOut();
      setBusy(false);
      return;
    }
    // Schritt 2: Bestätigung per E-Mail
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
      setMessage(t.codeWrong);
      setBusy(false);
      return;
    }
    router.replace(safeNext(params.get("next")));
  }

  if (step === "signup-sent") {
    return (
      <div className="flex flex-col gap-3">
        <h1 className="font-serif text-3xl font-medium">{t.sentTitle}</h1>
        <p className="text-sm text-mist">{t.sentText(email)}</p>
      </div>
    );
  }

  if (step === "code") {
    return (
      <form onSubmit={onCode} className="flex flex-col gap-4">
        <h1 className="font-serif text-3xl font-medium">{t.confirmTitle}</h1>
        <p className="text-sm text-mist">{t.confirmText(email)}</p>
        <label className="flex flex-col gap-1 text-sm">
          {t.codeLabel}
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
        <button type="submit" disabled={busy} className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-night hover:bg-gold-soft disabled:opacity-50">
          {busy ? t.checking : t.login}
        </button>
        <button type="button" disabled={cooldown > 0} onClick={() => sendCode()} className="text-sm text-mist underline disabled:no-underline disabled:opacity-60">
          {cooldown > 0 ? t.resendIn(cooldown) : t.resend}
        </button>
        {message && <p className="text-sm text-red-300">{message}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={onCredentials} className="flex flex-col gap-4">
      <h1 className="font-serif text-3xl font-medium">{mode === "signup" ? t.signupTitle : t.login}</h1>
      {mode === "signup" && <p className="text-sm text-mist">{t.signupSub}</p>}
      <label className="flex flex-col gap-1 text-sm">
        {t.email}
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t.password}
        <input
          type="password"
          required
          minLength={12}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
        />
        {mode === "signup" && <span className="text-xs text-mist">{t.minChars}</span>}
      </label>
      <button type="submit" disabled={busy} className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-night hover:bg-gold-soft disabled:opacity-50">
        {busy ? t.wait : mode === "signup" ? t.create : t.next}
      </button>
      {mode === "login" && <p className="text-xs text-mist">{t.protect}</p>}
      {message && <p className="text-sm text-snow">{message}</p>}
      <button
        type="button"
        onClick={() => {
          setMode(mode === "signup" ? "login" : "signup");
          setMessage(null);
        }}
        className="text-sm text-mist underline"
      >
        {mode === "signup" ? t.toLogin : t.toSignup}
      </button>
    </form>
  );
}
