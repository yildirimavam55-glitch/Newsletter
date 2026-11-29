"use client";

import { useActionState } from "react";
import { createOrganization, type OnboardingState } from "./actions";

export function OnboardingForm() {
  const [state, action, pending] = useActionState<OnboardingState, FormData>(
    createOrganization,
    {},
  );

  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        Firmenname
        <input
          name="name"
          required
          minLength={2}
          maxLength={120}
          className="rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="acceptDpa" required className="mt-1" />
        <span>
          Ich schließe den Auftragsverarbeitungsvertrag (AVV) nach Art. 28 DSGVO ab. Wir verarbeiten
          die Daten deiner Empfänger ausschließlich in deinem Auftrag und auf Servern in der EU.
        </span>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-900"
      >
        {pending ? "Wird angelegt…" : "Firma anlegen"}
      </button>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
