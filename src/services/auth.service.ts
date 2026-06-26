import type { AuthResponse, User } from "@/types/api";
import { normalizeUser } from "@/lib/user-normalization";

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
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password, captchaToken, referralCode }),
  });
  return res.json();
}

export async function logout(): Promise<{ success: boolean }> {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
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
