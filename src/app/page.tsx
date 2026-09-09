import { CreateTaskForm } from "@/features/tasks/components/CreateTaskForm";
import { TaskBoard } from "@/features/tasks/components/TaskBoard";
import { prisma } from "@/lib/prisma";
import type { Task } from "@/features/tasks/types";

export const dynamic = "force-dynamic";

async function getTasks(): Promise<Task[]> {
  return prisma.task.findMany({ orderBy: { createdAt: "desc" } });
}

export default async function Home() {
  const tasks = await getTasks();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Task Board
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          A Next.js + Prisma + PostgreSQL demo for the Cloud Agent environment.
        </p>
      </header>

      <CreateTaskForm />
      <TaskBoard tasks={tasks} />
    </main>
  );
}
