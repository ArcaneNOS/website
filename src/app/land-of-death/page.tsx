import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { LAND_OF_DEATH_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function LandOfDeathPage() {
  await requireServerAuth("/land-of-death");

  return <WikiPlayerGuide guide={LAND_OF_DEATH_GUIDE} />;
}
