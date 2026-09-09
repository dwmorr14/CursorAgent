import { describe, expect, it } from "vitest";
import {
  countActive,
  filterTasks,
  MAX_TITLE_LENGTH,
  sortByPriority,
  validateCreateTaskInput,
} from "./taskFilters";
import type { Task } from "./types";

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: crypto.randomUUID(),
    title: "Task",
    priority: 2,
    completed: false,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    ...overrides,
  };
}

describe("filterTasks", () => {
  const tasks = [
    makeTask({ id: "a", completed: false }),
    makeTask({ id: "b", completed: true }),
    makeTask({ id: "c", completed: false }),
  ];

  it("returns every task for the 'all' filter", () => {
    expect(filterTasks(tasks, "all")).toHaveLength(3);
  });

  it("returns only incomplete tasks for the 'active' filter", () => {
    expect(filterTasks(tasks, "active").map((t) => t.id)).toEqual(["a", "c"]);
  });

  it("returns only completed tasks for the 'completed' filter", () => {
    expect(filterTasks(tasks, "completed").map((t) => t.id)).toEqual(["b"]);
  });
});

describe("sortByPriority", () => {
  it("orders by priority desc, then newest first, without mutating input", () => {
    const input = [
      makeTask({ id: "low", priority: 1, createdAt: new Date("2026-01-03") }),
      makeTask({ id: "high-old", priority: 3, createdAt: new Date("2026-01-01") }),
      makeTask({ id: "high-new", priority: 3, createdAt: new Date("2026-01-02") }),
    ];

    expect(sortByPriority(input).map((t) => t.id)).toEqual([
      "high-new",
      "high-old",
      "low",
    ]);
    expect(input[0].id).toBe("low");
  });
});

describe("countActive", () => {
  it("counts only incomplete tasks", () => {
    expect(
      countActive([
        makeTask({ completed: false }),
        makeTask({ completed: true }),
        makeTask({ completed: false }),
      ]),
    ).toBe(2);
  });
});

describe("validateCreateTaskInput", () => {
  it("accepts a valid title and priority", () => {
    const result = validateCreateTaskInput({ title: "  Ship it  ", priority: "3" });
    expect(result).toEqual({ ok: true, value: { title: "Ship it", priority: 3 } });
  });

  it("rejects an empty title", () => {
    const result = validateCreateTaskInput({ title: "   ", priority: 1 });
    expect(result.ok).toBe(false);
  });

  it("rejects a title over the length limit", () => {
    const result = validateCreateTaskInput({
      title: "x".repeat(MAX_TITLE_LENGTH + 1),
      priority: 1,
    });
    expect(result.ok).toBe(false);
  });

  it("rejects an out-of-range priority", () => {
    expect(validateCreateTaskInput({ title: "ok", priority: 9 }).ok).toBe(false);
    expect(validateCreateTaskInput({ title: "ok", priority: 0 }).ok).toBe(false);
  });
});
