import { OnboardingForm } from "./onboarding-form";

export const metadata = { title: "Firma anlegen" };

export default function OnboardingPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 py-8">
      <div>
        <h1 className="text-2xl font-semibold">Willkommen!</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Lege deine Firma an. Danach kannst du Kontakte importieren und deinen ersten Newsletter
          erstellen.
        </p>
      </div>
      <OnboardingForm />
    </div>
  );
}
