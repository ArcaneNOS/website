export interface ItemInfo {
  vnum: number;
  name: string;
  description: string | null;
  iconId: number;
}

export interface ItemInfoResponse {
  success: boolean;
  error: string | null;
  item: ItemInfo | null;
}
