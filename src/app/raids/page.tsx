import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/raids");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { RAIDS_GUIDE } from "@/data/player-guide-pages";

export default async function RaidsPage() {
  return <WikiPlayerGuide guide={RAIDS_GUIDE} />;
}
