import { create } from "zustand";

import type { SessionStore } from "./type";

const INITIAL_SESSION_STATE = {
  user: null,
  status: "idle" as const,
};

export const useSessionStore = create<SessionStore>((set) => ({
  ...INITIAL_SESSION_STATE,
  actions: {
    sessionLoaded: (user) => set({ user, status: "ready" }),
    sessionLoading: () => set({ status: "loading" }),
    sessionFailed: () => set({ user: null, status: "error" }),
    sessionCleared: () => set(INITIAL_SESSION_STATE),
  },
}));
