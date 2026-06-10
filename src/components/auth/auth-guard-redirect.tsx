"use client";

import { useAuthGuard } from "@/hooks/use-auth-guard";

// Redirects to the login page when client-side auth state is cleared (e.g.
// logout from the navbar) on a page whose content is rendered on the server.
export function AuthGuardRedirect() {
  useAuthGuard();
  return null;
}
