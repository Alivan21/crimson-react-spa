import { useShallow } from "zustand/react/shallow";

import { useSessionStore } from "./store";

export function useSession() {
  return useSessionStore(
    useShallow((state) => ({
      user: state.user,
      status: state.status,
      sessionLoaded: state.actions.sessionLoaded,
      sessionLoading: state.actions.sessionLoading,
      sessionFailed: state.actions.sessionFailed,
      sessionCleared: state.actions.sessionCleared,
    }))
  );
}
