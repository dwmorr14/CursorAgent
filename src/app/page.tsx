import { NoteForm } from "@/features/notes/components/NoteForm";
import { NoteList } from "@/features/notes/components/NoteList";
import { getNotes } from "@/features/notes/lib/getNotes";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const notes = await getNotes();

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-8 px-4 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          CursorAgent Notes
        </h1>
        <p className="text-sm text-slate-500">
          A tiny demo of the mandated stack: Next.js App Router, React 19,
          Zustand, Tailwind, and Prisma on PostgreSQL.
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <NoteForm />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Recent notes ({notes.length})
        </h2>
        <NoteList notes={notes} />
      </section>
    </main>
  );
}
