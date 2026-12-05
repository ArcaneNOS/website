import { publicProxyGet } from "@/lib/http/proxy";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ vnum: string }> },
) {
  const { vnum } = await params;
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get("lang") || "en";

  return publicProxyGet(`/api/items/${vnum}?lang=${lang}`, "Failed to fetch item info", {
    successFlagOnError: true,
  });
}
