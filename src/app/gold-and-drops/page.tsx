import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { GOLD_AND_DROPS_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function GoldAndDropsPage() {
  await requireServerAuth("/gold-and-drops");

  return <WikiPlayerGuide guide={GOLD_AND_DROPS_GUIDE} />;
}
