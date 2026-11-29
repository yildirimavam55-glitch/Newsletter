import { z } from "zod";

/** Rollenadressen: werden selten persönlich gelesen und verursachen häufig Beschwerden. */
const ROLE_PREFIXES = new Set([
  "info", "admin", "administrator", "webmaster", "postmaster", "hostmaster", "abuse",
  "noreply", "no-reply", "support", "sales", "kontakt", "contact", "office", "buero", "mail",
]);

/** Kleine Startliste bekannter Wegwerf-Domains; später durch gepflegte Liste ersetzen. */
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "10minutemail.com", "guerrillamail.com", "tempmail.com", "temp-mail.org",
  "yopmail.com", "trashmail.com", "trashmail.de", "wegwerfmail.de", "sharklasers.com",
  "getnada.com", "dispostable.com", "maildrop.cc", "throwawaymail.com", "einrot.com",
]);

/** Häufige Tippfehler bei großen Anbietern. */
const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.de": "gmail.com", "gmx.dee": "gmx.de",
  "web.dee": "web.de", "hotmial.com": "hotmail.com", "outlok.com": "outlook.com", "t-onlin.de": "t-online.de",
};

const emailSchema = z.email();

export type EmailCheck =
  | { ok: true; email: string; warning?: "role" }
  | { ok: false; email: string; reason: "invalid" | "disposable" | "typo"; suggestion?: string };

export function checkEmail(raw: string): EmailCheck {
  const email = raw.trim().toLowerCase();
  if (!emailSchema.safeParse(email).success) return { ok: false, email, reason: "invalid" };

  const [local, domain] = email.split("@");
  if (DOMAIN_TYPOS[domain]) {
    return { ok: false, email, reason: "typo", suggestion: `${local}@${DOMAIN_TYPOS[domain]}` };
  }
  if (DISPOSABLE_DOMAINS.has(domain)) return { ok: false, email, reason: "disposable" };
  if (ROLE_PREFIXES.has(local)) return { ok: true, email, warning: "role" };
  return { ok: true, email };
}

export const REASON_LABELS: Record<string, string> = {
  invalid: "ungültig",
  disposable: "Wegwerf-Adresse",
  typo: "Tippfehler vermutet",
  role: "Rollenadresse",
  duplicate: "doppelt in der Datei",
};
