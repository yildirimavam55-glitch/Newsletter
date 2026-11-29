import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** CSV-Export aller Kontakte der eigenen Firma (Datenportabilität, Art. 20 DSGVO). */
export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new NextResponse("Nicht angemeldet", { status: 401 });

  const { data: ok } = await supabase.rpc("session_second_factor_ok");
  if (!ok) return new NextResponse("Bitte erneut anmelden", { status: 401 });

  const { data: member } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();
  if (!member) return new NextResponse("Keine Firma", { status: 404 });

  const rows: string[][] = [["email", "vorname", "nachname", "status", "angelegt"]];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data } = await supabase
      .from("contacts")
      .select("email, first_name, last_name, status, created_at")
      .eq("organization_id", member.organization_id)
      .order("created_at")
      .range(from, from + pageSize - 1);
    if (!data?.length) break;
    for (const c of data) rows.push([c.email, c.first_name ?? "", c.last_name ?? "", c.status, c.created_at]);
    if (data.length < pageSize) break;
  }

  await supabase.from("audit_log").insert({
    organization_id: member.organization_id,
    actor_id: user.id,
    action: "contacts.exported",
    details: { count: rows.length - 1 },
  });

  // Schutz vor CSV-Formel-Injection beim Öffnen in Excel
  const cell = (v: string) => {
    const s = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const csv = "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kontakte-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
