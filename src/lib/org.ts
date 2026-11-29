import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type CurrentOrg = {
  id: string;
  name: string;
  role: "owner" | "admin" | "editor";
  plan: string;
  trialEndsAt: string;
};

/** Eingeloggt mit zweitem Faktor? Ohne → zurück zur Anmeldung. */
export async function requireSecureSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/app");

  const { data: ok } = await supabase.rpc("session_second_factor_ok");
  if (!ok) {
    await supabase.auth.signOut();
    redirect("/login?notice=reauth");
  }
  return { supabase, user };
}

/** Liefert Nutzer und Organisation. Ohne Organisation → /app/onboarding. */
export async function requireOrg() {
  const { supabase, user } = await requireSecureSession();

  const { data } = await supabase
    .from("organization_members")
    .select("role, organizations(id, name, plan, trial_ends_at)")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  const org = data?.organizations as unknown as
    | { id: string; name: string; plan: string; trial_ends_at: string }
    | null;
  if (!data || !org) redirect("/app/onboarding");

  return {
    supabase,
    user,
    org: {
      id: org.id,
      name: org.name,
      role: data.role,
      plan: org.plan,
      trialEndsAt: org.trial_ends_at,
    } as CurrentOrg,
  };
}

/** Effektiver Plan: Während der Testphase gelten alle Pro-Funktionen. */
export function effectivePlan(org: CurrentOrg): "free" | "start" | "plus" | "pro" {
  if (org.plan === "trial") return new Date(org.trialEndsAt) > new Date() ? "pro" : "free";
  return (["free", "start", "plus", "pro"].includes(org.plan) ? org.plan : "free") as "free";
}

export function trialDaysLeft(org: CurrentOrg) {
  if (org.plan !== "trial") return null;
  const ms = new Date(org.trialEndsAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / 86_400_000));
}
