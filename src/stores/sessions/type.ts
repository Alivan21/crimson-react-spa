export type SessionStatus = "idle" | "loading" | "ready" | "error";

export type SessionUser = {
  name?: string;
  email?: string;
  avatarSrc?: string;
};

export type SessionState = {
  user: SessionUser | null;
  status: SessionStatus;
};

export type SessionActions = {
  sessionLoaded: (user: SessionUser) => void;
  sessionLoading: () => void;
  sessionFailed: () => void;
  sessionCleared: () => void;
};

export type SessionStore = SessionState & {
  actions: SessionActions;
};
