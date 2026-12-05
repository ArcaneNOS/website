import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/gold-and-drops");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { GOLD_AND_DROPS_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function GoldAndDropsPage() {
  return <WikiPlayerGuide guide={GOLD_AND_DROPS_GUIDE} />;
}
