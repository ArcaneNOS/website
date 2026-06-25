import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { STARTER_PACKS_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function StarterPacksPage() {
  await requireServerAuth("/starter-packs");

  return <WikiPlayerGuide guide={STARTER_PACKS_GUIDE} />;
}
