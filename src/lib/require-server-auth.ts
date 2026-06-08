import { redirect } from "next/navigation";
import { buildLoginHref } from "@/lib/auth-redirect";
import { getServerUser } from "@/lib/server-auth";

export async function requireServerAuth(nextPath: string) {
  const user = await getServerUser();

  if (!user) {
    redirect(buildLoginHref(nextPath));
  }

  return user;
}
