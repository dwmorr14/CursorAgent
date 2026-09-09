export interface Note {
  id: string;
  body: string;
  author: string;
  createdAt: Date;
}

export interface NoteInput {
  body: string;
  author: string;
}

export type NoteValidationResult =
  | { ok: true; value: NoteInput }
  | { ok: false; error: string };
