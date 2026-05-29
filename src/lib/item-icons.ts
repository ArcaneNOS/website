const ITEM_ICON_BASE_PATH = "/assets/img/items";

export function getItemIconUrl(iconId: number | null | undefined): string {
  if (typeof iconId !== "number" || !Number.isFinite(iconId) || iconId < 0) {
    return `${ITEM_ICON_BASE_PATH}/0.webp`;
  }

  return `${ITEM_ICON_BASE_PATH}/${Math.trunc(iconId)}.webp`;
}
