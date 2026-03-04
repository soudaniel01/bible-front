import * as React from "react";
import { clearAccessToken, getAccessToken } from "@/lib/authStorage";
import * as authApi from "@/services/authApi";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextValue = {
  status: AuthStatus;
  user: authApi.MeResponse | null;
  signIn(email: string, password: string): Promise<void>;
  signUp(name: string, email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  refreshSession(): Promise<void>;
};

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = React.useState<AuthStatus>("loading");
  const [user, setUser] = React.useState<authApi.MeResponse | null>(null);

  const refreshSession = React.useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setUser(null);
      setStatus("unauthenticated");
      return;
    }

    setStatus("loading");
    try {
      const me = await authApi.me();
      setUser(me);
      setStatus("authenticated");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg === "UNAUTHORIZED") clearAccessToken();
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  React.useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const signIn = React.useCallback(async (email: string, password: string) => {
    setStatus("loading");
    try {
      await authApi.login(email, password);
      const me = await authApi.me();
      setUser(me);
      setStatus("authenticated");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg === "UNAUTHORIZED") clearAccessToken();
      setUser(null);
      setStatus("unauthenticated");
      throw e;
    }
  }, []);

  const signUp = React.useCallback(async (name: string, email: string, password: string) => {
    await authApi.register(name, email, password);
  }, []);

  const signOut = React.useCallback(async () => {
    setStatus("loading");
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      signIn,
      signUp,
      signOut,
      refreshSession,
    }),
    [refreshSession, signIn, signOut, signUp, status, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}

