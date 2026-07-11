import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/battle-pass");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { BATTLE_PASS_GUIDE } from "@/data/player-guide-pages";

export default async function BattlePassPage() {
  return <WikiPlayerGuide guide={BATTLE_PASS_GUIDE} />;
}
