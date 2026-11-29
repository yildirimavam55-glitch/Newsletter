import { Suspense } from "react";
import { LoginForm } from "./login-form";

export const metadata = { title: "Anmelden" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6 py-20">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
