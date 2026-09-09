import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const existing = await prisma.note.count();
  if (existing > 0) {
    console.log(`Seed skipped: ${existing} note(s) already present.`);
    return;
  }

  await prisma.note.createMany({
    data: [
      { body: "Welcome to CursorAgent Notes!", author: "system" },
      {
        body: "This note is served from PostgreSQL via Prisma.",
        author: "system",
      },
    ],
  });

  console.log("Seed complete: inserted starter notes.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
