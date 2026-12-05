import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/land-of-death");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { LAND_OF_DEATH_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function LandOfDeathPage() {
  return <WikiPlayerGuide guide={LAND_OF_DEATH_GUIDE} />;
}
