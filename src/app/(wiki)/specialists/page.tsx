import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/specialists");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { SPECIALISTS_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function SpecialistsPage() {
  return <WikiPlayerGuide guide={SPECIALISTS_GUIDE} />;
}
