"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().trim().min(2, "Bitte mindestens 2 Zeichen.").max(120),
  acceptDpa: z.literal("on", { message: "Bitte stimme dem AVV zu." }),
});

export type OnboardingState = { error?: string };

export async function createOrganization(
  _prev: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    acceptDpa: formData.get("acceptDpa"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };

  const supabase = await createClient();
  const { data: orgId, error } = await supabase.rpc("create_organization", {
    org_name: parsed.data.name,
    accept_dpa: true,
  });
  if (error || !orgId) return { error: "Firma konnte nicht angelegt werden." };

  // Standardliste, damit der Kunde sofort Kontakte importieren kann
  await supabase.from("lists").insert({ organization_id: orgId, name: "Newsletter" });

  redirect("/app");
}
