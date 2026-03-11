import type { User } from "@/types/api";

export const AUTH_COOKIE_NAME = "auth-token";
export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
export const AUTH_TIMEOUT_MS = 5000;

export const DEV_FAKE_USER: User = {
  accountId: 1,
  accountName: "Admin",
  email: null,
  authority: "Admin",
  coins: 100,
  characters: [
    { id: 1, name: "Winchester", level: 99, class: "Swordsman", gender: "Male", heroLevel: 80, reputation: 50000 },
    { id: 2, name: "Shadowblade", level: 85, class: "Archer", gender: "Female", heroLevel: 45, reputation: 30000 },
  ],
};
