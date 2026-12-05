import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/battle-pass");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { BATTLE_PASS_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function BattlePassPage() {
  return <WikiPlayerGuide guide={BATTLE_PASS_GUIDE} />;
}
