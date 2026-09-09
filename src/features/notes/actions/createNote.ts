"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { validateNote } from "@/features/notes/lib/validateNote";

export interface CreateNoteState {
  status: "idle" | "success" | "error";
  message: string;
}

export async function createNote(
  _prevState: CreateNoteState,
  formData: FormData,
): Promise<CreateNoteState> {
  const validation = validateNote({
    body: formData.get("body")?.toString(),
    author: formData.get("author")?.toString(),
  });

  if (!validation.ok) {
    return { status: "error", message: validation.error };
  }

  try {
    await prisma.note.create({ data: validation.value });
    revalidatePath("/");
    return { status: "success", message: "Note posted." };
  } catch (error) {
    console.error("Failed to create note", error);
    return {
      status: "error",
      message: "Something went wrong while saving your note.",
    };
  }
}
