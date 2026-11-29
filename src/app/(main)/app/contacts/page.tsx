import { Suspense } from "react";
import { requireOrg } from "@/lib/org";
import { AddContactForm } from "./add-contact-form";
import { ImportForm } from "./import-form";
import { DeleteButton } from "./delete-button";

export const metadata = { title: "Kontakte" };

const STATUS_LABELS: Record<string, string> = {
  pending: "Bestätigung offen",
  subscribed: "Abonniert",
  unsubscribed: "Abgemeldet",
  bounced: "Unzustellbar",
  complained: "Beschwerde",
};

async function Contacts({ searchParams }: { searchParams: PageProps<"/app/contacts">["searchParams"] }) {
  const { supabase, org } = await requireOrg();
  const q = (await searchParams).q;
  const search = typeof q === "string" ? q.trim() : "";

  const { data: lists } = await supabase
    .from("lists")
    .select("id, name")
    .eq("organization_id", org.id)
    .order("created_at");

  let query = supabase
    .from("contacts")
    .select("id, email, first_name, last_name, status, created_at", { count: "exact" })
    .eq("organization_id", org.id)
    .order("created_at", { ascending: false })
    .limit(100);
  if (search) query = query.ilike("email", `%${search.replace(/[%_]/g, "")}%`);
  const { data: contacts, count } = await query;

  const listOptions = lists ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Kontakte</h1>
          <p className="text-sm text-zinc-500">{count ?? 0} insgesamt</p>
        </div>
        <div className="flex items-center gap-3">
        {/* Download-Route: bewusst <a> statt <Link>, damit kein Prefetch einen Export auslöst */}
        <a href="/app/contacts/export" download className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
          CSV exportieren
        </a>
        <form className="flex gap-2">
          <input
            name="q"
            defaultValue={search}
            placeholder="E-Mail suchen"
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </form>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <h2 className="mb-4 font-semibold">Kontakt hinzufügen</h2>
          <AddContactForm lists={listOptions} />
        </section>
        <section className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <h2 className="mb-4 font-semibold">CSV importieren</h2>
          <ImportForm lists={listOptions} />
        </section>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
            <tr>
              <th className="px-4 py-3 font-medium">E-Mail</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Angelegt</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {(contacts ?? []).map((c) => (
              <tr key={c.id} className="border-b border-zinc-100 last:border-0 dark:border-zinc-900">
                <td className="px-4 py-2">{c.email}</td>
                <td className="px-4 py-2">{[c.first_name, c.last_name].filter(Boolean).join(" ")}</td>
                <td className="px-4 py-2">{STATUS_LABELS[c.status] ?? c.status}</td>
                <td className="px-4 py-2 text-zinc-500">
                  {new Date(c.created_at).toLocaleDateString("de-DE")}
                </td>
                <td className="px-4 py-2 text-right">
                  <DeleteButton id={c.id} email={c.email} />
                </td>
              </tr>
            ))}
            {!contacts?.length && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">
                  Noch keine Kontakte.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ContactsPage(props: PageProps<"/app/contacts">) {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">Lade…</p>}>
      <Contacts searchParams={props.searchParams} />
    </Suspense>
  );
}
