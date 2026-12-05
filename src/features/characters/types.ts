export interface Character {
  id: number;
  accountId: number;
  accountName: string;
  isLinkedAccount: boolean;
  name: string;
  level: number;
  class: string;
  gender: string | null;
  heroLevel: number;
  reputation: number;
}
