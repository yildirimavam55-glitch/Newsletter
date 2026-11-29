"use client";

import { useState } from "react";
import Papa from "papaparse";
import { checkEmail, REASON_LABELS } from "@/lib/contacts/validate";
import { importContacts } from "./actions";

type Row = { email: string; first_name?: string; last_name?: string };
type Analysis = {
  rows: Row[];
  problems: Record<string, number>;
  roles: number;
  total: number;
};

const BATCH = 200;
const EMAIL_KEYS = ["email", "e-mail", "mail", "e_mail", "emailadresse", "e-mail-adresse"];
const FIRST_KEYS = ["first_name", "firstname", "vorname"];
const LAST_KEYS = ["last_name", "lastname", "nachname"];

function pick(row: Record<string, string>, keys: string[]) {
  const key = Object.keys(row).find((k) => keys.includes(k.trim().toLowerCase()));
  return key ? row[key]?.trim() : undefined;
}

function analyse(data: Record<string, string>[]): Analysis {
  const problems: Record<string, number> = {};
  const seen = new Set<string>();
  const rows: Row[] = [];
  let roles = 0;
  for (const raw of data) {
    const email = pick(raw, EMAIL_KEYS) ?? "";
    const check = checkEmail(email);
    if (!check.ok) {
      problems[check.reason] = (problems[check.reason] ?? 0) + 1;
      continue;
    }
    if (seen.has(check.email)) {
      problems.duplicate = (problems.duplicate ?? 0) + 1;
      continue;
    }
    seen.add(check.email);
    if (check.warning === "role") roles++;
    rows.push({ email: check.email, first_name: pick(raw, FIRST_KEYS), last_name: pick(raw, LAST_KEYS) });
  }
  return { rows, problems, roles, total: data.length };
}

export function ImportForm({ lists }: { lists: { id: string; name: string }[] }) {
  const [listId, setListId] = useState(lists[0]?.id ?? "");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [consent, setConsent] = useState(false);
  const [includeRoles, setIncludeRoles] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function onFile(file: File) {
    setStatus(null);
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        const a = analyse(res.data);
        setAnalysis(a);
        if (!a.total) setStatus("Keine Zeilen gefunden. Die Datei braucht eine Spalte „email“.");
      },
      error: () => setStatus("Die Datei konnte nicht gelesen werden."),
    });
  }

  async function onImport() {
    if (!analysis) return;
    setBusy(true);
    let inserted = 0, existing = 0, skipped = 0;
    for (let i = 0; i < analysis.rows.length; i += BATCH) {
      setStatus(`Importiere ${Math.min(i + BATCH, analysis.rows.length)} von ${analysis.rows.length}…`);
      const res = await importContacts({
        listId,
        rows: analysis.rows.slice(i, i + BATCH),
        confirmConsent: consent,
        includeRoleAddresses: includeRoles,
      });
      if (!res.ok) {
        setStatus(`Fehler: ${res.error}`);
        setBusy(false);
        return;
      }
      inserted += res.inserted;
      existing += res.existing;
      skipped += res.skipped;
    }
    setStatus(`Fertig: ${inserted} neu, ${existing} schon vorhanden, ${skipped} übersprungen.`);
    setAnalysis(null);
    setConsent(false);
    setBusy(false);
  }

  return (
    <div className="flex flex-col gap-3 text-sm">
      <select
        value={listId}
        onChange={(e) => setListId(e.target.value)}
        className="rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
      >
        {lists.map((l) => (
          <option key={l.id} value={l.id}>
            {l.name}
          </option>
        ))}
      </select>
      <input
        type="file"
        accept=".csv,text/csv"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        className="text-sm"
      />
      <p className="text-xs text-zinc-500">
        Spalten: email (Pflicht), vorname, nachname. Komma oder Semikolon als Trennzeichen.
      </p>

      {analysis && analysis.total > 0 && (
        <div className="flex flex-col gap-2 rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
          <p>
            <strong>{analysis.rows.length}</strong> von {analysis.total} Zeilen sind importierbar.
          </p>
          {Object.entries(analysis.problems).map(([k, v]) => (
            <p key={k} className="text-zinc-600 dark:text-zinc-400">
              {v} × {REASON_LABELS[k]} (wird übersprungen)
            </p>
          ))}
          {analysis.roles > 0 && (
            <label className="flex items-start gap-2 text-zinc-600 dark:text-zinc-400">
              <input type="checkbox" checked={includeRoles} onChange={(e) => setIncludeRoles(e.target.checked)} className="mt-0.5" />
              {analysis.roles} Rollenadressen (z. B. info@) trotzdem importieren
            </label>
          )}
          <label className="flex items-start gap-2 text-xs">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
            Ich bestätige, dass für alle Kontakte eine nachweisbare Einwilligung zum Newsletter-Empfang
            vorliegt. Gekaufte oder fremde Adresslisten sind nicht erlaubt.
          </label>
          <button
            onClick={onImport}
            disabled={!consent || busy || !analysis.rows.length}
            className="rounded-full bg-zinc-900 px-4 py-2 font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-900"
          >
            {busy ? "Importiere…" : "Importieren"}
          </button>
        </div>
      )}
      {status && <p className="text-zinc-700 dark:text-zinc-300">{status}</p>}
    </div>
  );
}
