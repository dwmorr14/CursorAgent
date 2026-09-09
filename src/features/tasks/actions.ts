"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { validateCreateTaskInput } from "./taskFilters";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

export async function createTask(formData: FormData): Promise<ActionResult> {
  const validation = validateCreateTaskInput({
    title: formData.get("title"),
    priority: formData.get("priority"),
  });

  if (!validation.ok) {
    return { ok: false, error: validation.error };
  }

  try {
    await prisma.task.create({ data: validation.value });
    revalidatePath("/");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not save the task. Please try again." };
  }
}

export async function toggleTask(id: string): Promise<ActionResult> {
  try {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return { ok: false, error: "Task not found." };
    }

    await prisma.task.update({
      where: { id },
      data: { completed: !task.completed },
    });
    revalidatePath("/");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not update the task." };
  }
}

export async function deleteTask(id: string): Promise<ActionResult> {
  try {
    await prisma.task.delete({ where: { id } });
    revalidatePath("/");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not delete the task." };
  }
}
