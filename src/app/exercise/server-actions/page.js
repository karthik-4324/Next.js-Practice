"use client";

import { useActionState } from "react";
import { createNote } from "./actions";

const initialState = {
  success: false,
  message: "",
};

export default function Page() {
  const [state, formAction, isPending] = useActionState(
    createNote,
    initialState
  );

  return (
    <form action={formAction}>
      <input name="title" placeholder="Note title" />

      <textarea name="content" placeholder="Write your note..." />

      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save Note"}
      </button>

      {state.message && <p>{state.message}</p>}
    </form>
  );
}