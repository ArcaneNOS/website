import { forwardAccountRequest } from "@/features/account/account-proxy";

export function POST(request: Request) {
  return forwardAccountRequest("two-factor/disable", request);
}
