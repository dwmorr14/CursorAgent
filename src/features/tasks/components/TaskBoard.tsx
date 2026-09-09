"use client";

import { useTransition } from "react";
import { deleteTask, toggleTask } from "../actions";
import { countActive, filterTasks, sortByPriority } from "../taskFilters";
import type { Task, TaskFilter } from "../types";
import { useTaskFilterStore } from "../useTaskFilterStore";

const PRIORITY_LABELS: Record<number, string> = {
  1: "Low",
  2: "Medium",
  3: "High",
};

const FILTERS: TaskFilter[] = ["all", "active", "completed"];

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const filter = useTaskFilterStore((state) => state.filter);
  const setFilter = useTaskFilterStore((state) => state.setFilter);
  const [isPending, startTransition] = useTransition();

  const visibleTasks = sortByPriority(filterTasks(tasks, filter));
  const activeCount = countActive(tasks);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1 rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`rounded-md px-3 py-1 text-sm capitalize transition ${
                filter === option
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {activeCount} active
        </span>
      </div>

      {visibleTasks.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          No tasks here yet.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibleTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <input
                type="checkbox"
                checked={task.completed}
                aria-label={`Toggle ${task.title}`}
                disabled={isPending}
                onChange={() => startTransition(() => void toggleTask(task.id))}
                className="h-4 w-4 accent-zinc-900 dark:accent-white"
              />
              <span
                className={`flex-1 text-sm ${
                  task.completed
                    ? "text-zinc-400 line-through dark:text-zinc-600"
                    : "text-zinc-900 dark:text-zinc-100"
                }`}
              >
                {task.title}
              </span>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {PRIORITY_LABELS[task.priority] ?? "Medium"}
              </span>
              <button
                type="button"
                aria-label={`Delete ${task.title}`}
                disabled={isPending}
                onClick={() => startTransition(() => void deleteTask(task.id))}
                className="rounded-md px-2 py-1 text-sm text-zinc-400 transition hover:text-red-600 disabled:opacity-60"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
