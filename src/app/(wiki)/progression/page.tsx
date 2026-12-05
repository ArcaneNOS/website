import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/progression");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { PROGRESSION_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function ProgressionPage() {
  return <WikiPlayerGuide guide={PROGRESSION_GUIDE} />;
}
