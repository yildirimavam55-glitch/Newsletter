import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Übersicht" };

async function Dashboard() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/app");

  const { data: orgs } = await supabase.from("organizations").select("id, name").limit(1);
  const org = orgs?.[0];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Hallo{org ? `, ${org.name}` : ""}</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {["Kontakte", "Kampagnen", "KI-Monatsplan"].map((t) => (
          <div key={t} className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <h2 className="font-semibold">{t}</h2>
            <p className="text-sm text-zinc-500">Kommt in den nächsten Schritten.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AppHome() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
      <Suspense fallback={<p className="text-sm text-zinc-500">Lade…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
