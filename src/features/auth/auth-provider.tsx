"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { User } from "@/features/auth/types";
import * as authService from "@/features/auth/auth-api";

interface AuthResult {
  success: boolean;
  error: string | null;
  requiresTwoFactor?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, captchaToken?: string, rememberMe?: boolean, twoFactorCode?: string) => Promise<AuthResult>;
  register: (username: string, email: string, password: string, captchaToken?: string, referralCode?: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateUserCoins: (coins: number) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
  initialUser,
  children,
}: {
  initialUser: User | null;
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(initialUser);

  const login = useCallback(async (
    username: string,
    password: string,
    captchaToken?: string,
    rememberMe = false,
    twoFactorCode?: string,
  ): Promise<AuthResult> => {
    const res = await authService.login(username, password, captchaToken, rememberMe, twoFactorCode);
    if (res.success && res.user) {
      const refreshed = await authService.getMe();
      setUser(refreshed.user ?? res.user);
    }
    return { success: res.success, error: res.error, requiresTwoFactor: res.requiresTwoFactor };
  }, []);

  const register = useCallback(async (username: string, email: string, password: string, captchaToken?: string, referralCode?: string): Promise<AuthResult> => {
    const res = await authService.register(username, email, password, captchaToken, referralCode);
    return { success: res.success, error: res.error };
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const res = await authService.getMe();
    setUser(res.user);
  }, []);

  const updateUserCoins = useCallback((coins: number) => {
    setUser((current) => current ? { ...current, coins } : current);
  }, []);

  const value = useMemo(
    () => ({ user, login, register, logout, refreshUser, updateUserCoins }),
    [user, login, register, logout, refreshUser, updateUserCoins],
  );

  return (
    <AuthContext value={value}>
      {children}
    </AuthContext>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
