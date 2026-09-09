import type { Note } from "@/features/notes/types";
import { formatRelativeTime } from "@/features/notes/lib/formatRelativeTime";

interface NoteListProps {
  notes: Note[];
}

export function NoteList({ notes }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        No notes yet. Be the first to post one.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {notes.map((note) => (
        <li
          key={note.id}
          className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
        >
          <p className="whitespace-pre-wrap text-slate-800">{note.body}</p>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-600">{note.author}</span>
            <time dateTime={note.createdAt.toISOString()}>
              {formatRelativeTime(note.createdAt)}
            </time>
          </div>
        </li>
      ))}
    </ul>
  );
}
