import { Suspense } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { LoginForm } from "./login-form";

export const metadata = { title: "Anmelden" };

export default function LoginPage() {
  return (
    <div className="night-glow flex flex-1 flex-col bg-night text-snow">
      <header className="mx-auto w-full max-w-6xl px-6 py-5">
        <Link href="/" className="font-serif text-xl font-semibold">{SITE.name}</Link>
      </header>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-20">
        <div className="gold-edge rounded-3xl bg-night-2 p-7 sm:p-9">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
        <p className="mt-6 text-center text-xs text-mist">
          Geschützt mit Bestätigung per E-Mail · Daten in Frankfurt ·{" "}
          <Link href="/datenschutz" className="underline hover:text-snow">Datenschutz</Link>
        </p>
      </main>
    </div>
  );
}
