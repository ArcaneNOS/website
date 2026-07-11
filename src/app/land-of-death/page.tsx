import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/land-of-death");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { LAND_OF_DEATH_GUIDE } from "@/data/player-guide-pages";

export default async function LandOfDeathPage() {
  return <WikiPlayerGuide guide={LAND_OF_DEATH_GUIDE} />;
}
