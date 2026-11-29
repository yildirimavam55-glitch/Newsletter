import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Bestätigungslink aus der Registrierungs-Mail (PKCE). Die E-Mail gilt danach als bestätigt;
 *  für den Zugang zur App ist trotzdem die Anmeldung mit Passwort + Code nötig. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      await supabase.auth.signOut();
      return NextResponse.redirect(`${origin}/login?notice=confirmed`);
    }
  }
  return NextResponse.redirect(`${origin}/login?error=link`);
}
