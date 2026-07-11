import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/shops-and-crafting");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { SHOPS_AND_CRAFTING_GUIDE } from "@/data/player-guide-pages";

export default async function ShopsAndCraftingPage() {
  return <WikiPlayerGuide guide={SHOPS_AND_CRAFTING_GUIDE} />;
}
