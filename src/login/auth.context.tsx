import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { authApi, extractUser } from "./auth.api";
import type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "./auth.types";

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      await authApi.refresh();

      const response = await authApi.getProfile();
      const profile = extractUser(response);

      if (!profile) {
        throw new Error("Unable to load user profile");
      }

      setUser(profile);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        await authApi.refresh();

        const response = await authApi.getProfile();
        const profile = extractUser(response);

        if (active) {
          setUser(profile);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, []);

  const login = async (payload: LoginPayload) => {
    const response = await authApi.login(payload);

    let authenticatedUser = extractUser(response);

    // If login response does not include the user,
    // fetch the authenticated profile using the cookie.
    if (!authenticatedUser) {
      const profileResponse = await authApi.getProfile();
      authenticatedUser = extractUser(profileResponse);
    }

    if (!authenticatedUser) {
      throw new Error("Unable to load authenticated user");
    }

    setUser(authenticatedUser);

    return authenticatedUser;
  };

  const register = async (payload: RegisterPayload) => {
    await authApi.register(payload);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider",
    );
  }

  return context;
}