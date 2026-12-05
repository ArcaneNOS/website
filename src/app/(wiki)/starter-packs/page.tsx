import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/starter-packs");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { STARTER_PACKS_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function StarterPacksPage() {
  return <WikiPlayerGuide guide={STARTER_PACKS_GUIDE} />;
}
