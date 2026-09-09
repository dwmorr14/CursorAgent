import type { NoteValidationResult } from "@/features/notes/types";

export const MAX_NOTE_LENGTH = 280;
export const MAX_AUTHOR_LENGTH = 40;
export const DEFAULT_AUTHOR = "anonymous";

export function validateNote(input: {
  body?: string | null;
  author?: string | null;
}): NoteValidationResult {
  const body = (input.body ?? "").trim();
  const author = (input.author ?? "").trim() || DEFAULT_AUTHOR;

  if (body.length === 0) {
    return { ok: false, error: "Note cannot be empty." };
  }

  if (body.length > MAX_NOTE_LENGTH) {
    return {
      ok: false,
      error: `Note cannot exceed ${MAX_NOTE_LENGTH} characters.`,
    };
  }

  if (author.length > MAX_AUTHOR_LENGTH) {
    return {
      ok: false,
      error: `Author cannot exceed ${MAX_AUTHOR_LENGTH} characters.`,
    };
  }

  return { ok: true, value: { body, author } };
}
