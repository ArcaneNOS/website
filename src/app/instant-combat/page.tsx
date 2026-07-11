import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/instant-combat");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { INSTANT_COMBAT_GUIDE } from "@/data/player-guide-pages";

export default async function InstantCombatPage() {
  return <WikiPlayerGuide guide={INSTANT_COMBAT_GUIDE} />;
}
