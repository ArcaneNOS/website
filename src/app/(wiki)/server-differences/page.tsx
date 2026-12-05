import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/server-differences");

import { WikiPlayerGuide } from "@/features/wiki/components/wiki-player-guide";
import { SERVER_DIFFERENCES_GUIDE } from "@/features/wiki/data/player-guide-pages";

export default async function ServerDifferencesPage() {
  return <WikiPlayerGuide guide={SERVER_DIFFERENCES_GUIDE} />;
}
