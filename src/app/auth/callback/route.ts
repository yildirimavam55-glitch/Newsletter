import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Link aus einer Auth-Mail (PKCE):
 *  - Anmelde-Link nach erfolgreicher Passwortprüfung → zweiter Faktor erfüllt → weiter in die App
 *  - Registrierungs-Bestätigung (ohne Passwortprüfung) → abmelden, danach normale Anmeldung */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/app";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/app";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const { data: ok } = await supabase.rpc("session_second_factor_ok");
      if (ok) return NextResponse.redirect(`${origin}${safeNext}`);
      await supabase.auth.signOut();
      return NextResponse.redirect(`${origin}/login?notice=confirmed`);
    }
  }
  return NextResponse.redirect(`${origin}/login?error=link`);
}
