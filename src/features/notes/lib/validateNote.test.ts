import { describe, expect, it } from "vitest";
import {
  DEFAULT_AUTHOR,
  MAX_AUTHOR_LENGTH,
  MAX_NOTE_LENGTH,
  validateNote,
} from "@/features/notes/lib/validateNote";

describe("validateNote", () => {
  it("accepts a well-formed note and trims whitespace", () => {
    const result = validateNote({ body: "  hello world  ", author: " ada " });

    expect(result).toEqual({
      ok: true,
      value: { body: "hello world", author: "ada" },
    });
  });

  it("falls back to the default author when none is provided", () => {
    const result = validateNote({ body: "hi" });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.author).toBe(DEFAULT_AUTHOR);
    }
  });

  it("rejects an empty body", () => {
    const result = validateNote({ body: "   " });

    expect(result).toEqual({ ok: false, error: "Note cannot be empty." });
  });

  it("rejects a body over the max length", () => {
    const result = validateNote({ body: "x".repeat(MAX_NOTE_LENGTH + 1) });

    expect(result.ok).toBe(false);
  });

  it("rejects an author over the max length", () => {
    const result = validateNote({
      body: "ok",
      author: "y".repeat(MAX_AUTHOR_LENGTH + 1),
    });

    expect(result.ok).toBe(false);
  });
});
