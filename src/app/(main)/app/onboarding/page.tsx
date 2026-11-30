import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireSecureSession } from "@/lib/org";
import { OnboardingForm } from "./onboarding-form";

export const metadata = { title: "Firma anlegen" };

async function Gate() {
  const { supabase, user } = await requireSecureSession();
  const { data } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();
  if (data) redirect("/app");
  return <OnboardingForm />;
}

export default function OnboardingPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 py-8">
      <div>
        <h1 className="text-2xl font-semibold">Willkommen!</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Lege deine Firma an. Ab dann läuft deine 14-tägige Testphase mit allen Professional-Funktionen.
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-zinc-500">Lade…</p>}>
        <Gate />
      </Suspense>
    </div>
  );
}
