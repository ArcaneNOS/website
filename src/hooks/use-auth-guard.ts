"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";

/**
 * Auth guard hook — redirects to /login if user is not authenticated.
 * Returns the authenticated user or null while redirecting.
 */
export function useAuthGuard() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  return { user };
}
