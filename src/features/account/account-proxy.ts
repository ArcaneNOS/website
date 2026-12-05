import { NextResponse } from "next/server";
import { authenticatedProxy, errorResponse, readJsonBody } from "@/lib/http/proxy";

type JsonObject = Record<string, unknown>;

const operations = {
  email: { method: "PUT", error: "Email change failed" },
  password: { method: "PUT", error: "Password change failed" },
  "two-factor": { method: "GET", error: "Failed to load two-factor status" },
  "two-factor/setup": { method: "POST", error: "Two-factor setup failed" },
  "two-factor/enable": { method: "POST", error: "Two-factor enable failed" },
  "two-factor/disable": { method: "POST", error: "Two-factor disable failed" },
} as const;

type AccountOperation = keyof typeof operations;

function successPayload(operation: AccountOperation, data: JsonObject, body?: JsonObject) {
  switch (operation) {
    case "email":
      return { success: true, email: data.email || body?.newEmail };
    case "password":
      return { success: true };
    case "two-factor/setup":
      return { success: true, secret: data.secret, provisioningUri: data.provisioningUri };
    default:
      return { success: true, enabled: Boolean(data.enabled) };
  }
}

export async function forwardAccountRequest(operation: AccountOperation, request?: Request) {
  const { method, error } = operations[operation];
  const body = request ? await readJsonBody<JsonObject>(request) : undefined;
  if (method !== "GET" && !body) return errorResponse("Invalid request body", 400);

  try {
    const result = await authenticatedProxy(method, `/api/user/${operation}`, body ?? undefined);
    if (result instanceof NextResponse) return result;

    const { res, data } = result;
    if (!res.ok || !data.success) {
      const message = typeof data.error === "string" && data.error ? data.error : error;
      return errorResponse(message, res.status >= 400 ? res.status : 400);
    }
    return NextResponse.json(successPayload(operation, data, body ?? undefined));
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
