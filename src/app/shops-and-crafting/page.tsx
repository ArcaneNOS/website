import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { SHOPS_AND_CRAFTING_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function ShopsAndCraftingPage() {
  await requireServerAuth("/shops-and-crafting");

  return <WikiPlayerGuide guide={SHOPS_AND_CRAFTING_GUIDE} />;
}
