import type { ChangeEmailResponse, ChangePasswordResponse } from "@/types/api";

export async function changeEmail(
  password: string,
  newEmail: string,
): Promise<ChangeEmailResponse> {
  const res = await fetch("/api/user/email", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password, newEmail }),
  });
  return res.json();
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<ChangePasswordResponse> {
  const res = await fetch("/api/user/password", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  return res.json();
}
