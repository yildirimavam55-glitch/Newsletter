import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type CurrentOrg = {
  id: string;
  name: string;
  role: "owner" | "admin" | "editor";
};

/** Liefert den eingeloggten Nutzer und seine Organisation.
 *  Ohne Login → /login, ohne Organisation → /app/onboarding. */
export async function requireOrg() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/app");

  const { data } = await supabase
    .from("organization_members")
    .select("role, organizations(id, name)")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  const org = data?.organizations as unknown as { id: string; name: string } | null;
  if (!data || !org) redirect("/app/onboarding");

  return {
    supabase,
    user,
    org: { id: org.id, name: org.name, role: data.role } as CurrentOrg,
  };
}
