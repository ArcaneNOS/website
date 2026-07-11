import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/progression");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { PROGRESSION_GUIDE } from "@/data/player-guide-pages";

export default async function ProgressionPage() {
  return <WikiPlayerGuide guide={PROGRESSION_GUIDE} />;
}
