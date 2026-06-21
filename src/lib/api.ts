export const DEFAULT_API_URL = "https://api.arcanegn.com";

function resolveApiUrl(value = process.env.API_URL): string {
  const apiUrl = (value?.trim() || DEFAULT_API_URL).replace(/\/+$/, "");
  const parsedUrl = new URL(apiUrl);

  if (parsedUrl.protocol !== "https:") {
    throw new Error("API_URL must use HTTPS");
  }

  return apiUrl;
}

export const API_URL = resolveApiUrl();

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${API_URL}${path}`;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options?.headers,
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    throw new ApiError(res.status, `API error: ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  return apiFetch<T>(path, { method: "GET", ...init });
}

export async function apiPost<T>(
  path: string,
  body: unknown,
  init?: RequestInit,
): Promise<T> {
  return apiFetch<T>(path, {
    method: "POST",
    body: JSON.stringify(body),
    ...init,
  });
}
