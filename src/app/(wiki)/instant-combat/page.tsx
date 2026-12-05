import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/instant-combat");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { INSTANT_COMBAT_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function InstantCombatPage() {
  return <WikiPlayerGuide guide={INSTANT_COMBAT_GUIDE} />;
}
