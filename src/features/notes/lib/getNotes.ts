import { prisma } from "@/lib/prisma";
import type { Note } from "@/features/notes/types";

const MAX_NOTES = 50;

export async function getNotes(): Promise<Note[]> {
  return prisma.note.findMany({
    orderBy: { createdAt: "desc" },
    take: MAX_NOTES,
  });
}
