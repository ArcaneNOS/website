import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/starter-packs");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { STARTER_PACKS_GUIDE } from "@/data/player-guide-pages";

export default async function StarterPacksPage() {
  return <WikiPlayerGuide guide={STARTER_PACKS_GUIDE} />;
}
