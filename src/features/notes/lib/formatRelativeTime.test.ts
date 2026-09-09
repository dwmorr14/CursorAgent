import { describe, expect, it } from "vitest";
import { formatRelativeTime } from "@/features/notes/lib/formatRelativeTime";

describe("formatRelativeTime", () => {
  const now = new Date("2026-01-01T12:00:00.000Z");

  it("returns 'just now' for sub-minute deltas", () => {
    const from = new Date(now.getTime() - 30 * 1000);
    expect(formatRelativeTime(from, now)).toBe("just now");
  });

  it("returns minutes for sub-hour deltas", () => {
    const from = new Date(now.getTime() - 5 * 60 * 1000);
    expect(formatRelativeTime(from, now)).toBe("5m ago");
  });

  it("returns hours for sub-day deltas", () => {
    const from = new Date(now.getTime() - 3 * 60 * 60 * 1000);
    expect(formatRelativeTime(from, now)).toBe("3h ago");
  });

  it("returns days for multi-day deltas", () => {
    const from = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(from, now)).toBe("2d ago");
  });
});
