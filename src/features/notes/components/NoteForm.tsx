"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import {
  createNote,
  type CreateNoteState,
} from "@/features/notes/actions/createNote";
import { MAX_NOTE_LENGTH } from "@/features/notes/lib/validateNote";
import { useNotesStore } from "@/features/notes/store/useNotesStore";

const INITIAL_STATE: CreateNoteState = { status: "idle", message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Posting..." : "Post note"}
    </button>
  );
}

export function NoteForm() {
  const [state, formAction] = useActionState(createNote, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const registerCreated = useNotesStore((store) => store.registerCreated);
  const createdThisSession = useNotesStore((store) => store.createdThisSession);

  useEffect(() => {
    if (state.status === "success") {
      registerCreated();
      formRef.current?.reset();
    }
  }, [state, registerCreated]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-3">
      <input
        type="text"
        name="author"
        placeholder="Your name (optional)"
        maxLength={40}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
      />
      <textarea
        name="body"
        required
        rows={3}
        maxLength={MAX_NOTE_LENGTH}
        placeholder="Share a note..."
        className="resize-none rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
      />
      <div className="flex items-center justify-between">
        <SubmitButton />
        <span className="text-xs text-slate-500" data-testid="session-count">
          {createdThisSession} posted this session
        </span>
      </div>
      {state.status === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {state.message}
        </p>
      ) : null}
      {state.status === "success" ? (
        <p className="text-sm text-green-600" role="status">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
