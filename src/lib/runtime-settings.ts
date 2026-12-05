import { getCloudflareContext } from "@opennextjs/cloudflare";

type Setting = "API_URL" | "NEXT_PUBLIC_TURNSTILE_SITE_KEY";

export function readRuntimeSetting(name: Setting): string | undefined {
  const local = process.env[name]?.trim();
  if (local) return local;

  // A standalone Next.js server has no Worker request context.
  try {
    const bindings = getCloudflareContext().env as Partial<Record<Setting, string>>;
    return bindings[name]?.trim() || undefined;
  } catch {
    return undefined;
  }
}
