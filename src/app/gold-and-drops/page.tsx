import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/gold-and-drops");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { GOLD_AND_DROPS_GUIDE } from "@/data/player-guide-pages";

export default async function GoldAndDropsPage() {
  return <WikiPlayerGuide guide={GOLD_AND_DROPS_GUIDE} />;
}
