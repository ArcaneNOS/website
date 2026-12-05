export function parseBackendUrl(value: string | undefined): string {
  if (!value?.trim()) throw new Error("Set API_URL to the backend HTTPS base URL.");

  const url = new URL(value.trim());
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error("API_URL must use HTTPS and contain only a host and optional base path.");
  }
  return url.href.replace(/\/+$/, "");
}
