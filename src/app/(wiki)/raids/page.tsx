import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/raids");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { RAIDS_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function RaidsPage() {
  return <WikiPlayerGuide guide={RAIDS_GUIDE} />;
}
