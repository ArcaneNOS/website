import { requestJson } from "@/lib/http/client";
import type { AuthResponse, User } from "@/features/auth/types";
import { normalizeUser } from "@/features/auth/user-normalization";

export async function login(
  username: string,
  password: string,
  captchaToken?: string,
  rememberMe = false,
  twoFactorCode?: string,
): Promise<AuthResponse> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, captchaToken, rememberMe, twoFactorCode }),
  });
  const data = await res.json();

  return {
    ...data,
    user: normalizeUser(data.user),
  };
}

export async function register(
  username: string,
  email: string,
  password: string,
  captchaToken?: string,
  referralCode?: string,
): Promise<{ success: boolean; error: string | null }> {
  return requestJson("/api/auth/register", { method: "POST", body: { username, email, password, captchaToken, referralCode } });
}

export async function logout(): Promise<{ success: boolean }> {
  return requestJson("/api/auth/logout", { method: "POST" });
}

export async function getMe(): Promise<{ user: User | null }> {
  const res = await fetch("/api/auth/me", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();

  return {
    user: normalizeUser(data.user),
  };
}
