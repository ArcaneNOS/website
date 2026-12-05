import { NextResponse } from "next/server";
import { searchWiki } from "@/features/wiki/wiki-search-index";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  return NextResponse.json({ results: searchWiki(query) });
}
