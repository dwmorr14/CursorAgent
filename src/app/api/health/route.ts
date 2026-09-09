import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const noteCount = await prisma.note.count();
    return NextResponse.json({ status: "ok", database: "up", noteCount });
  } catch (error) {
    console.error("Health check failed", error);
    return NextResponse.json(
      { status: "error", database: "down" },
      { status: 503 },
    );
  }
}
