import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { BATTLE_PASS_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function BattlePassPage() {
  await requireServerAuth("/battle-pass");

  return <WikiPlayerGuide guide={BATTLE_PASS_GUIDE} />;
}
