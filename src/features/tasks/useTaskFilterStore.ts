import { create } from "zustand";
import type { TaskFilter } from "./types";

interface TaskFilterState {
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
}

export const useTaskFilterStore = create<TaskFilterState>((set) => ({
  filter: "all",
  setFilter: (filter) => set({ filter }),
}));
