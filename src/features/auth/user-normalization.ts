import type { Character } from "@/features/characters/types";
import type { User } from "@/features/auth/types";

type UserInput = Partial<Record<keyof User, unknown>>;
type CharacterInput = Partial<Record<keyof Character, unknown>>;

function toNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function toStringValue(value: unknown): string {
  return value == null ? "" : String(value);
}

function toNullableString(value: unknown): string | null {
  return value == null ? null : String(value);
}

export function normalizeCharacter(value: unknown): Character {
  const character = (value ?? {}) as CharacterInput;

  return {
    id: toNumber(character.id),
    accountId: toNumber(character.accountId),
    accountName: toStringValue(character.accountName),
    isLinkedAccount: Boolean(character.isLinkedAccount),
    name: toStringValue(character.name),
    level: toNumber(character.level),
    class: toStringValue(character.class),
    gender: toNullableString(character.gender),
    heroLevel: toNumber(character.heroLevel),
    reputation: toNumber(character.reputation),
  };
}

export function normalizeCharacters(value: unknown): Character[] {
  return Array.isArray(value) ? value.map(normalizeCharacter) : [];
}

export function normalizeUser(value: unknown): User | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const user = value as UserInput;

  return {
    accountId: toNumber(user.accountId),
    accountName: toStringValue(user.accountName),
    email: toNullableString(user.email),
    authority: toStringValue(user.authority),
    coins: toNumber(user.coins),
    twoFactorEnabled: Boolean(user.twoFactorEnabled),
    referralCode: toNullableString(user.referralCode),
    referredByAccountId: user.referredByAccountId == null ? null : toNumber(user.referredByAccountId),
    referrerAccountName: toNullableString(user.referrerAccountName),
    referredAtUtc: toNullableString(user.referredAtUtc),
    referralRewardsBlocked: Boolean(user.referralRewardsBlocked),
    referralRewardsBlockedReason: toNullableString(user.referralRewardsBlockedReason),
    referralRewardsCheckedAtUtc: toNullableString(user.referralRewardsCheckedAtUtc),
    characters: normalizeCharacters(user.characters),
  };
}
