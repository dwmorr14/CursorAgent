import { create } from "zustand";

interface NotesSessionState {
  createdThisSession: number;
  registerCreated: () => void;
  reset: () => void;
}

export const useNotesStore = create<NotesSessionState>((set) => ({
  createdThisSession: 0,
  registerCreated: () =>
    set((state) => ({ createdThisSession: state.createdThisSession + 1 })),
  reset: () => set({ createdThisSession: 0 }),
}));
