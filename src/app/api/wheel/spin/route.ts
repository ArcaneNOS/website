import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/lib/auth";

const API_URL = process.env.API_URL || "http://localhost:5000";

const MOCK_PRIZES = [
  { id: 1, prizeType: "Coins", amount: 100 },
  { id: 2, prizeType: "Coins", amount: 500 },
  { id: 3, prizeType: "Gold", amount: 50000, itemVNum: 1 },
  { id: 4, prizeType: "Gold", amount: 200000, itemVNum: 1 },
  { id: 5, prizeType: "Item", amount: 1, itemVNum: 1126 },
  { id: 6, prizeType: "Item", amount: 1, itemVNum: 1127 },
  { id: 7, prizeType: "Jackpot", amount: 1, itemVNum: 1129 },
  { id: 8, prizeType: "Jackpot", amount: 1, itemVNum: 1147 },
];

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  let body: { characterId?: number; jackpotId?: number; useFreeSpin?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`${API_URL}/api/wheel/spin`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: data.error || "Spin failed" },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    if (process.env.NODE_ENV === "development") {
      const randomPrize = MOCK_PRIZES[Math.floor(Math.random() * MOCK_PRIZES.length)];
      return NextResponse.json({
        success: true,
        prize: randomPrize,
        isJackpot: randomPrize.prizeType === "Jackpot",
        newBalance: 50,
        spinsRemaining: 9,
        pityCount: 6,
      });
    }

    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
