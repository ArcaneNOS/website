export type WheelPrizeType = "Coins" | "Gold" | "Item" | "Jackpot";

export interface WheelPrize {
  id: number;
  prizeType: WheelPrizeType;
  amount: number;
  itemVNum?: number;
  chance: number;
  name?: string;
  icon?: string;
}

export interface WheelSlice {
  index: number;
  isJackpot: boolean;
  prize: WheelPrize;
}

export interface WheelConfigResponse {
  prizes: WheelPrize[];
  slices?: WheelSlice[];
  spinCost: number;
  userSpinsRemaining: number;
  freeSpinAvailable: boolean;
  maxDailySpins: number;
  pityCount: number;
  pityThreshold: number;
}

export interface WonPrize {
  id: number;
  prizeType: WheelPrizeType;
  amount: number;
  itemVNum?: number;
  name?: string;
  icon?: string;
}

export interface SpinResponse {
  success: boolean;
  prize?: WonPrize;
  slices: WheelSlice[];
  landingSliceIndex: number;
  isJackpot: boolean;
  newBalance: number;
  spinsRemaining: number;
  pityCount: number;
  error?: string;
}
