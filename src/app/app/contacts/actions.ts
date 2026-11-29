"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireOrg } from "@/lib/org";
import { checkEmail } from "@/lib/contacts/validate";

const IMPORT_CONSENT_TEXT =
  "Der Kunde bestätigt beim Import, dass für alle importierten Kontakte eine nachweisbare Einwilligung zum Erhalt des Newsletters vorliegt.";
const MANUAL_CONSENT_TEXT =
  "Der Kunde bestätigt beim manuellen Anlegen, dass für diesen Kontakt eine nachweisbare Einwilligung vorliegt.";

const rowSchema = z.object({
  email: z.string().max(320),
  first_name: z.string().max(100).optional(),
  last_name: z.string().max(100).optional(),
});

const importSchema = z.object({
  listId: z.uuid(),
  rows: z.array(rowSchema).min(1).max(200), // Client schickt in Paketen à 200 (URL-Länge bei .in())
  confirmConsent: z.literal(true),
  includeRoleAddresses: z.boolean(),
});

export type ImportResult =
  | { ok: true; inserted: number; existing: number; skipped: number }
  | { ok: false; error: string };

type Row = z.infer<typeof rowSchema>;

/** Legt Kontakte an, ohne bestehende zu verändern: Abgemeldete bleiben abgemeldet. */
async function insertContacts(
  rows: Row[],
  listId: string,
  source: "import" | "manual",
  consentText: string,
) {
  const { supabase, user, org } = await requireOrg();

  const { data: list } = await supabase
    .from("lists")
    .select("id")
    .eq("id", listId)
    .eq("organization_id", org.id)
    .maybeSingle();
  if (!list) throw new Error("Liste nicht gefunden.");

  const emails = rows.map((r) => r.email);
  const { data: before } = await supabase
    .from("contacts")
    .select("email")
    .eq("organization_id", org.id)
    .in("email", emails);
  const existingSet = new Set((before ?? []).map((c) => c.email));

  const fresh = rows.filter((r) => !existingSet.has(r.email));
  if (fresh.length) {
    const { error } = await supabase.from("contacts").upsert(
      fresh.map((r) => ({
        organization_id: org.id,
        email: r.email,
        first_name: r.first_name || null,
        last_name: r.last_name || null,
        status: "subscribed",
      })),
      { onConflict: "organization_id,email", ignoreDuplicates: true },
    );
    if (error) throw new Error("Kontakte konnten nicht gespeichert werden.");
  }

  const { data: all } = await supabase
    .from("contacts")
    .select("id, email, status")
    .eq("organization_id", org.id)
    .in("email", emails);

  const contacts = all ?? [];
  await supabase.from("list_contacts").upsert(
    contacts.map((c) => ({ list_id: listId, contact_id: c.id, organization_id: org.id })),
    { onConflict: "list_id,contact_id", ignoreDuplicates: true },
  );

  const freshSet = new Set(fresh.map((r) => r.email));
  const newContacts = contacts.filter((c) => freshSet.has(c.email));
  if (newContacts.length) {
    await supabase.from("consents").insert(
      newContacts.map((c) => ({
        organization_id: org.id,
        contact_id: c.id,
        list_id: listId,
        source,
        consent_text: consentText,
        confirmed_at: new Date().toISOString(),
      })),
    );
  }

  await supabase.from("audit_log").insert({
    organization_id: org.id,
    actor_id: user.id,
    action: source === "import" ? "contacts.imported" : "contact.created",
    details: { list_id: listId, inserted: newContacts.length, existing: existingSet.size },
  });

  return { inserted: newContacts.length, existing: existingSet.size };
}

export async function importContacts(input: unknown): Promise<ImportResult> {
  const parsed = importSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Ungültige Importdaten." };

  const seen = new Set<string>();
  const valid: Row[] = [];
  let skipped = 0;
  for (const row of parsed.data.rows) {
    const check = checkEmail(row.email);
    const roleBlocked = check.ok && check.warning === "role" && !parsed.data.includeRoleAddresses;
    if (!check.ok || roleBlocked || seen.has(check.email)) {
      skipped++;
      continue;
    }
    seen.add(check.email);
    valid.push({ ...row, email: check.email });
  }
  if (!valid.length) return { ok: true, inserted: 0, existing: 0, skipped };

  try {
    const res = await insertContacts(valid, parsed.data.listId, "import", IMPORT_CONSENT_TEXT);
    refresh();
    return { ok: true, ...res, skipped };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Import fehlgeschlagen." };
  }
}

export type AddState = { error?: string; success?: string };

export async function addContact(_prev: AddState, formData: FormData): Promise<AddState> {
  if (formData.get("consent") !== "on") return { error: "Bitte bestätige die Einwilligung." };
  const check = checkEmail(String(formData.get("email") ?? ""));
  if (!check.ok) {
    return {
      error: check.suggestion ? `Meintest du ${check.suggestion}?` : "Diese E-Mail-Adresse ist ungültig.",
    };
  }
  try {
    const res = await insertContacts(
      [
        {
          email: check.email,
          first_name: String(formData.get("first_name") ?? "").trim() || undefined,
          last_name: String(formData.get("last_name") ?? "").trim() || undefined,
        },
      ],
      String(formData.get("listId")),
      "manual",
      MANUAL_CONSENT_TEXT,
    );
    refresh();
    return res.inserted ? { success: "Kontakt angelegt." } : { error: "Kontakt existiert bereits." };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Fehler beim Speichern." };
  }
}

/** Betroffenenrecht auf Löschung: entfernt den Kontakt vollständig. */
export async function deleteContact(contactId: string) {
  const id = z.uuid().parse(contactId);
  const { supabase, user, org } = await requireOrg();
  const { error } = await supabase
    .from("contacts")
    .delete()
    .eq("id", id)
    .eq("organization_id", org.id);
  if (!error) {
    await supabase.from("audit_log").insert({
      organization_id: org.id,
      actor_id: user.id,
      action: "contact.deleted",
      details: { contact_id: id },
    });
  }
  refresh();
}
