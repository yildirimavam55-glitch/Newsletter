import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/** Supabase-Client für Server Components, Server Actions und Route Handlers.
 *  Läuft mit den Rechten des eingeloggten Nutzers – RLS greift immer. */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Aufruf aus einer Server Component: Session-Refresh übernimmt proxy.ts
          }
        },
      },
    },
  );
}
