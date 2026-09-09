import type { CreateTaskInput, Task, TaskFilter } from "./types";

export const MAX_TITLE_LENGTH = 120;
export const MIN_PRIORITY = 1;
export const MAX_PRIORITY = 3;

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  switch (filter) {
    case "active":
      return tasks.filter((task) => !task.completed);
    case "completed":
      return tasks.filter((task) => task.completed);
    default:
      return tasks;
  }
}

// Higher priority (larger number) and, as a tie-breaker, newer tasks surface first
// so the list mirrors what a user would triage next.
export function sortByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }
    return b.createdAt.getTime() - a.createdAt.getTime();
  });
}

export function countActive(tasks: Task[]): number {
  return tasks.reduce((total, task) => (task.completed ? total : total + 1), 0);
}

export function validateCreateTaskInput(input: {
  title: unknown;
  priority: unknown;
}): { ok: true; value: CreateTaskInput } | { ok: false; error: string } {
  if (typeof input.title !== "string") {
    return { ok: false, error: "Title is required." };
  }

  const title = input.title.trim();
  if (title.length === 0) {
    return { ok: false, error: "Title cannot be empty." };
  }
  if (title.length > MAX_TITLE_LENGTH) {
    return { ok: false, error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer.` };
  }

  const priority = Number(input.priority);
  if (!Number.isInteger(priority) || priority < MIN_PRIORITY || priority > MAX_PRIORITY) {
    return { ok: false, error: `Priority must be between ${MIN_PRIORITY} and ${MAX_PRIORITY}.` };
  }

  return { ok: true, value: { title, priority } };
}
