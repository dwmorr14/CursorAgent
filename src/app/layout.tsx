import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CursorAgent Notes",
  description: "A minimal Next.js + Prisma + PostgreSQL demo app.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
