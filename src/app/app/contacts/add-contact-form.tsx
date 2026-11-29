"use client";

import { useActionState } from "react";
import { addContact, type AddState } from "./actions";

const input =
  "rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900";

export function AddContactForm({ lists }: { lists: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState<AddState, FormData>(addContact, {});

  return (
    <form action={action} className="flex flex-col gap-3">
      <input name="email" type="email" required placeholder="E-Mail" className={input} />
      <div className="grid grid-cols-2 gap-3">
        <input name="first_name" placeholder="Vorname" className={input} />
        <input name="last_name" placeholder="Nachname" className={input} />
      </div>
      <select name="listId" className={input} defaultValue={lists[0]?.id}>
        {lists.map((l) => (
          <option key={l.id} value={l.id}>
            {l.name}
          </option>
        ))}
      </select>
      <label className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
        <input type="checkbox" name="consent" required className="mt-0.5" />
        Für diesen Kontakt liegt eine nachweisbare Einwilligung zum Newsletter-Empfang vor.
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-900"
      >
        {pending ? "Speichere…" : "Hinzufügen"}
      </button>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state.success && <p className="text-sm text-green-700">{state.success}</p>}
    </form>
  );
}
