import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/shops-and-crafting");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { SHOPS_AND_CRAFTING_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function ShopsAndCraftingPage() {
  return <WikiPlayerGuide guide={SHOPS_AND_CRAFTING_GUIDE} />;
}
