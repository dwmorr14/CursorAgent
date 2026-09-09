import { beforeEach, describe, expect, it } from "vitest";
import { useNotesStore } from "@/features/notes/store/useNotesStore";

describe("useNotesStore", () => {
  beforeEach(() => {
    useNotesStore.getState().reset();
  });

  it("starts with a zero session count", () => {
    expect(useNotesStore.getState().createdThisSession).toBe(0);
  });

  it("increments the session count when a note is registered", () => {
    useNotesStore.getState().registerCreated();
    useNotesStore.getState().registerCreated();

    expect(useNotesStore.getState().createdThisSession).toBe(2);
  });

  it("resets the session count", () => {
    useNotesStore.getState().registerCreated();
    useNotesStore.getState().reset();

    expect(useNotesStore.getState().createdThisSession).toBe(0);
  });
});
