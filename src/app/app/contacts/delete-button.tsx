"use client";

import { useState, useTransition } from "react";
import { deleteContact } from "./actions";

export function DeleteButton({ id, email }: { id: string; email: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();

  if (!confirming) {
    return (
      <button onClick={() => setConfirming(true)} className="text-xs text-zinc-500 hover:text-red-600">
        Löschen
      </button>
    );
  }
  return (
    <span className="flex justify-end gap-2 text-xs">
      <span className="text-zinc-500">{email} endgültig löschen?</span>
      <button
        disabled={pending}
        onClick={() => start(() => deleteContact(id))}
        className="font-medium text-red-600"
      >
        Ja
      </button>
      <button onClick={() => setConfirming(false)} className="text-zinc-500">
        Nein
      </button>
    </span>
  );
}
