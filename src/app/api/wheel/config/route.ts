import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, AUTH_TIMEOUT_MS } from "@/lib/auth";

const API_URL = process.env.API_URL || "http://localhost:5000";

const MOCK_CONFIG = {
  prizes: [
    { id: 1, prizeType: "Coins", amount: 100, chance: 30, name: "100 Coins" },
    { id: 2, prizeType: "Coins", amount: 500, chance: 20, name: "500 Coins" },
    { id: 3, prizeType: "Gold", amount: 50000, itemVNum: 1, chance: 15, name: "50K Gold" },
    { id: 4, prizeType: "Gold", amount: 200000, itemVNum: 1, chance: 10, name: "200K Gold" },
    { id: 5, prizeType: "Item", amount: 1, itemVNum: 1126, chance: 10, name: "Angel Wings" },
    { id: 6, prizeType: "Item", amount: 1, itemVNum: 1127, chance: 8, name: "Devil Wings" },
    { id: 7, prizeType: "Jackpot", amount: 1, itemVNum: 1129, chance: 4, name: "Legendary Mount" },
    { id: 8, prizeType: "Jackpot", amount: 1, itemVNum: 1147, chance: 3, name: "Mythic Pet" },
  ],
  spinCost: 50,
  userSpinsRemaining: 10,
  freeSpinAvailable: true,
  maxDailySpins: 0,
  pityCount: 5,
  pityThreshold: 30,
};

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const res = await fetch(`${API_URL}/api/wheel/config`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(AUTH_TIMEOUT_MS),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data.error || "Failed to fetch wheel config" },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    if (process.env.NODE_ENV === "development") {
      return NextResponse.json(MOCK_CONFIG);
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
