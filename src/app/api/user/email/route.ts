import { forwardAccountRequest } from "@/features/account/account-proxy";

export function PUT(request: Request) {
  return forwardAccountRequest("email", request);
}
