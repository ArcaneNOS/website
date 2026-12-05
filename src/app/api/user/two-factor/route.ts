import { forwardAccountRequest } from "@/features/account/account-proxy";

export function GET() {
  return forwardAccountRequest("two-factor");
}
