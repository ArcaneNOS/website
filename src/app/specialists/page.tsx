import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/specialists");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { SPECIALISTS_GUIDE } from "@/data/player-guide-pages";

export default async function SpecialistsPage() {
  return <WikiPlayerGuide guide={SPECIALISTS_GUIDE} />;
}
