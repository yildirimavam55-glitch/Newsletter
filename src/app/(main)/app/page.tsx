import { Suspense } from "react";
import Link from "next/link";
import { requireOrg, trialDaysLeft } from "@/lib/org";

export const metadata = { title: "Übersicht" };

async function Dashboard() {
  const { supabase, org } = await requireOrg();
  const { count: subscribed } = await supabase
    .from("contacts")
    .select("id", { count: "exact", head: true })
    .eq("organization_id", org.id)
    .eq("status", "subscribed");

  const days = trialDaysLeft(org);

  return (
    <div className="flex flex-col gap-6">
      {days !== null && (
        <div className="rounded-xl bg-note-soft p-4 text-sm text-ink">
          {days > 0
            ? `Testphase: noch ${days} ${days === 1 ? "Tag" : "Tage"} mit allen Professional-Funktionen.`
            : "Deine Testphase ist beendet. Dein Konto nutzt jetzt den Baukasten-Plan ohne KI."}
        </div>
      )}
      <h1 className="text-2xl font-semibold">Hallo, {org.name}</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/app/contacts" className="rounded-2xl border border-zinc-200 p-6 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
          <h2 className="font-semibold">Kontakte</h2>
          <p className="text-3xl font-semibold">{subscribed ?? 0}</p>
          <p className="text-sm text-zinc-500">aktive Abonnenten</p>
        </Link>
        <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <h2 className="font-semibold">Kampagnen</h2>
          <p className="text-sm text-zinc-500">Kommt in Woche 2.</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <h2 className="font-semibold">KI-Monatsplan</h2>
          <p className="text-sm text-zinc-500">Kommt in Woche 3.</p>
        </div>
      </div>
    </div>
  );
}

export default function AppHome() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">Lade…</p>}>
      <Dashboard />
    </Suspense>
  );
}
