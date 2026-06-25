import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { INSTANT_COMBAT_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function InstantCombatPage() {
  await requireServerAuth("/instant-combat");

  return <WikiPlayerGuide guide={INSTANT_COMBAT_GUIDE} />;
}
