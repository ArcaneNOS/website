import { cache } from "react";
import { cookies } from "next/headers";
import { API_URL } from "@/lib/api";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/lib/auth";
import { normalizeUser } from "@/lib/user-normalization";
import type { User } from "@/types/api";

export const getServerUser = cache(async (): Promise<User | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    if (!res.ok) {
      return null;
    }

    return normalizeUser(await res.json());
  } catch {
    return null;
  }
});
