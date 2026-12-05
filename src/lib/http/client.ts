interface JsonRequest {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  errorMessage?: string;
}

// Some endpoints return typed validation errors. Callers that need to throw on
// an unsuccessful status supply the message used by their existing UI.
export async function requestJson<T>(path: string, options: JsonRequest = {}): Promise<T> {
  const response = await fetch(path, {
    method: options.method ?? "GET",
    headers: { "Content-Type": "application/json" },
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
  });
  if (!response.ok && options.errorMessage) {
    throw new Error(`${options.errorMessage}: ${response.status}`);
  }
  return response.json() as Promise<T>;
}
