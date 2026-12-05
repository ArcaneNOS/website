export interface LeaderboardEntry {
  rank: number;
  characterName: string;
  level: number;
  heroLevel: number;
  class: string;
  value: number;
  displayValue: string;
  secondaryDisplayValue?: string | null;
  raidType?: string | null;
  clearTimeSeconds?: number | null;
  completedAtUtc?: string | null;
  memberNames: string[];
}

export interface LeaderboardSection {
  id: string;
  title: string;
  metricLabel: string;
  entries: LeaderboardEntry[];
}

export interface LeaderboardOverviewResponse {
  sections: LeaderboardSection[];
}
