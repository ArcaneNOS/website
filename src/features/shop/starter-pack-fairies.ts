export const STARTER_PACK_VNUMS = [30091, 30092] as const;
export const STARTER_PACK_FAIRY_SELECTION_COUNT = 2;

export const STARTER_PACK_FAIRIES = [
  { vnum: 4129, name: "Elkaim", element: "Fire" },
  { vnum: 4130, name: "Ladine", element: "Water" },
  { vnum: 4131, name: "Rumial", element: "Light" },
  { vnum: 4132, name: "Varik", element: "Shadow" },
] as const;

const starterPackVnumSet = new Set<number>(STARTER_PACK_VNUMS);
const starterPackFairyVnumSet = new Set<number>(
  STARTER_PACK_FAIRIES.map((fairy) => fairy.vnum),
);

export function isStarterPackVnum(vnum: number): boolean {
  return starterPackVnumSet.has(vnum);
}

export function normalizeStarterPackFairies(value: unknown): number[] {
  if (!Array.isArray(value)) return [];

  const selected = value
    .filter((vnum): vnum is number => typeof vnum === "number")
    .filter((vnum) => starterPackFairyVnumSet.has(vnum));

  return [...new Set(selected)];
}

export function areStarterPackFairiesEqual(
  left: readonly number[] | undefined,
  right: readonly number[] | undefined,
): boolean {
  const leftSelection = [...(left ?? [])].sort((a, b) => a - b);
  const rightSelection = [...(right ?? [])].sort((a, b) => a - b);

  return (
    leftSelection.length === rightSelection.length &&
    leftSelection.every((vnum, index) => vnum === rightSelection[index])
  );
}

export function formatStarterPackFairies(selectedFairies: readonly number[] | undefined): string {
  const selected = normalizeStarterPackFairies(selectedFairies);
  if (selected.length === 0) return "";

  return STARTER_PACK_FAIRIES
    .filter((fairy) => selected.includes(fairy.vnum))
    .map((fairy) => `${fairy.name} (${fairy.element})`)
    .join(", ");
}
